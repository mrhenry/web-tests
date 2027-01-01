function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(r, t) { for (var o = 0; o < t.length; o++) { var i = t[o]; i.enumerable = i.enumerable || !1, i.configurable = !0, "value" in i && (i.writable = !0), Object.defineProperty(r, _toPropertyKey(i.key), i); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
(function (cb) {
  // TODO : there are more cases and gotcha's.
  "use strict";

  var _this2 = this;
  var wrongThis = false;
  function c1() {
    var _this = this;
    if (typeof this !== "undefined") {
      wrongThis = true;
    }
    var c2 = function c2() {
      if (typeof _this !== "undefined") {
        wrongThis = true;
      }
    };
    c2();
  }
  function d1() {
    if (typeof this !== "undefined") {
      wrongThis = true;
    }
    var d2 = function d2() {
      if (typeof this !== "undefined") {
        wrongThis = true;
      }
    };
    d2();
  }
  var F1 = /*#__PURE__*/function () {
    function F1() {
      _classCallCheck(this, F1);
    }
    return _createClass(F1, [{
      key: "f2",
      value: function f2() {
        if (!(this instanceof F1)) {
          wrongThis = true;
        }
      }
    }, {
      key: "f3",
      value: function f3(cb) {
        cb();
      }
    }, {
      key: "f4",
      value: function f4(cb) {
        cb.apply(this);
      }
    }]);
  }();
  c1();
  d1();
  var f1 = new F1();
  f1.f2();
  f1.f3(function () {
    if (typeof this !== "undefined") {
      wrongThis = true;
    }
  });
  f1.f3(function () {
    if (typeof _this2 !== "undefined") {
      wrongThis = true;
    }
  });
  f1.f4(function () {
    if (this !== f1) {
      wrongThis = true;
    }
  });
  f1.f4(function () {
    if (typeof _this2 !== "undefined") {
      wrongThis = true;
    }
  });
  cb(!wrongThis);
})(callback);
