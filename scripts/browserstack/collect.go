package browserstack

import (
	"context"
	"errors"
	"fmt"
	"log"
	"net/http"
	"strings"
	"sync"
)

func (x *Client) CollectUAs(parentCtx context.Context, browser Browser, sessionName string) ([]string, error) {
	select {
	case <-parentCtx.Done():
		return nil, parentCtx.Err()
	default:
	}

	ctx, cancel := context.WithCancel(parentCtx)
	defer cancel()

	uaStrings := []string{}
	mu := &sync.Mutex{}

	handler := http.HandlerFunc(func(w http.ResponseWriter, req *http.Request) {
		w.Header().Add("Accept-CH", "Sec-CH-UA, UA")

		if req.URL.Path != "" && req.URL.Path != "/" {
			http.Error(w, http.StatusText(http.StatusNotFound), http.StatusNotFound)
			return
		}

		if req.UserAgent() == "" {
			http.Error(w, http.StatusText(http.StatusNotFound), http.StatusNotFound)
			return
		}

		if strings.Contains(browser.ResultKey(), "ios/") && strings.Contains(req.UserAgent(), "Macintosh") {
			w.Write([]byte{})
			return
		}

		mu.Lock()
		if strings.Contains(req.Header.Get("Accept"), "text/html") {
			uaStrings = append(uaStrings, req.UserAgent())
		} else if strings.Contains(req.UserAgent(), "Trident/4.0") {
			uaStrings = append(uaStrings, req.UserAgent())
		} else {
			// Browserstack has a separate process that also requests the test page.
			// This process has a different UA.
			// The "Accept" header seems to be a good smell.
			log.Println("------------------------------------------------------------------")
			for k, v := range req.Header {
				for _, vv := range v {
					log.Printf("%s – %s : %s", req.URL.Path, k, vv)
				}
			}

			log.Println("-- UA did not request \"text/html\"")
			log.Println("-- " + browser.ResultKey())
			log.Println("------------------------------------------------------------------")
		}
		mu.Unlock()

		w.Write([]byte{})
	})

	httpPort, err := newTestServer(ctx, handler)
	if err != nil {
		return nil, err
	}

	driver, err := dialWithRetry(ctx, x, browser, sessionName)
	if err != nil {
		return nil, err
	}

	defer deleteSession(driver)

	if err := driver.Navigate(ctx, fmt.Sprintf("http://bs-local.com:%d/", httpPort)); err != nil {
		return nil, err
	}

	if err := driver.Navigate(ctx, fmt.Sprintf("http://bs-local.com:%d/", httpPort)); err != nil {
		return nil, err
	}

	if ctx.Err() != nil {
		if errors.Is(ctx.Err(), context.DeadlineExceeded) {
			log.Println("test run deadline exceeded while collecting user agent")
		}

		return nil, ctx.Err()
	}

	mu.Lock()
	out := uniqueStringSlice(uaStrings)
	mu.Unlock()

	return out, nil
}
