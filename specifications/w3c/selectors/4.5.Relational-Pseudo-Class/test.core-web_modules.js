/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ 306
(module, __unused_webpack_exports, __webpack_require__) {


var isCallable = __webpack_require__(901);
var tryToString = __webpack_require__(823);

var $TypeError = TypeError;

// `Assert: IsCallable(argument) is true`
module.exports = function (argument) {
  if (isCallable(argument)) return argument;
  throw new $TypeError(tryToString(argument) + ' is not a function');
};


/***/ },

/***/ 606
(module, __unused_webpack_exports, __webpack_require__) {


var tryToString = __webpack_require__(823);

var $TypeError = TypeError;

module.exports = function (O, P) {
  if (!delete O[P]) throw new $TypeError('Cannot delete property ' + tryToString(P) + ' of ' + tryToString(O));
};


/***/ },

/***/ 837
(module) {


var $TypeError = TypeError;
var MAX_SAFE_INTEGER = 0x1FFFFFFFFFFFFF; // 2 ** 53 - 1 == 9007199254740991

module.exports = function (it) {
  if (it > MAX_SAFE_INTEGER) throw new $TypeError('Maximum allowed index exceeded');
  return it;
};


/***/ },

/***/ 2
(module) {


module.exports = {
  IndexSizeError: { s: 'INDEX_SIZE_ERR', c: 1, m: 1 },
  DOMStringSizeError: { s: 'DOMSTRING_SIZE_ERR', c: 2, m: 0 },
  HierarchyRequestError: { s: 'HIERARCHY_REQUEST_ERR', c: 3, m: 1 },
  WrongDocumentError: { s: 'WRONG_DOCUMENT_ERR', c: 4, m: 1 },
  InvalidCharacterError: { s: 'INVALID_CHARACTER_ERR', c: 5, m: 1 },
  NoDataAllowedError: { s: 'NO_DATA_ALLOWED_ERR', c: 6, m: 0 },
  NoModificationAllowedError: { s: 'NO_MODIFICATION_ALLOWED_ERR', c: 7, m: 1 },
  NotFoundError: { s: 'NOT_FOUND_ERR', c: 8, m: 1 },
  NotSupportedError: { s: 'NOT_SUPPORTED_ERR', c: 9, m: 1 },
  InUseAttributeError: { s: 'INUSE_ATTRIBUTE_ERR', c: 10, m: 1 },
  InvalidStateError: { s: 'INVALID_STATE_ERR', c: 11, m: 1 },
  SyntaxError: { s: 'SYNTAX_ERR', c: 12, m: 1 },
  InvalidModificationError: { s: 'INVALID_MODIFICATION_ERR', c: 13, m: 1 },
  NamespaceError: { s: 'NAMESPACE_ERR', c: 14, m: 1 },
  InvalidAccessError: { s: 'INVALID_ACCESS_ERR', c: 15, m: 1 },
  ValidationError: { s: 'VALIDATION_ERR', c: 16, m: 0 },
  TypeMismatchError: { s: 'TYPE_MISMATCH_ERR', c: 17, m: 1 },
  SecurityError: { s: 'SECURITY_ERR', c: 18, m: 1 },
  NetworkError: { s: 'NETWORK_ERR', c: 19, m: 1 },
  AbortError: { s: 'ABORT_ERR', c: 20, m: 1 },
  URLMismatchError: { s: 'URL_MISMATCH_ERR', c: 21, m: 1 },
  QuotaExceededError: { s: 'QUOTA_EXCEEDED_ERR', c: 22, m: 1 },
  TimeoutError: { s: 'TIMEOUT_ERR', c: 23, m: 1 },
  InvalidNodeTypeError: { s: 'INVALID_NODE_TYPE_ERR', c: 24, m: 1 },
  DataCloneError: { s: 'DATA_CLONE_ERR', c: 25, m: 1 }
};


/***/ },

/***/ 966
(module, __unused_webpack_exports, __webpack_require__) {


var aCallable = __webpack_require__(306);
var isNullOrUndefined = __webpack_require__(117);

// `GetMethod` abstract operation
// https://tc39.es/ecma262/#sec-getmethod
module.exports = function (V, P) {
  var func = V[P];
  return isNullOrUndefined(func) ? undefined : aCallable(func);
};


/***/ },

/***/ 901
(module) {


// https://tc39.es/ecma262/#sec-IsHTMLDDA-internal-slot
var documentAll = typeof document == 'object' && document.all;

// `IsCallable` abstract operation
// https://tc39.es/ecma262/#sec-iscallable
// eslint-disable-next-line unicorn/no-typeof-undefined -- required for testing
module.exports = typeof documentAll == 'undefined' && documentAll !== undefined ? function (argument) {
  return typeof argument == 'function' || argument === documentAll;
} : function (argument) {
  return typeof argument == 'function';
};


/***/ },

/***/ 117
(module) {


// we can't use just `it == null` since of `document.all` special case
// https://tc39.es/ecma262/#sec-islooselyequal
module.exports = function (it) {
  return it === null || it === undefined;
};


/***/ },

/***/ 395
(module) {


module.exports = false;


/***/ },

/***/ 269
(module) {


module.exports = Object.create ? Object.create(null) : {};


/***/ },

/***/ 741
(module) {


var ceil = Math.ceil;
var floor = Math.floor;

// `Math.trunc` method
// https://tc39.es/ecma262/#sec-math.trunc
// eslint-disable-next-line es/no-math-trunc -- safe
module.exports = Math.trunc || function trunc(x) {
  var n = +x;
  return (n > 0 ? floor : ceil)(n);
};


/***/ },

/***/ 259
(module) {


// -0, -0.5 and alike; anything but a number or `undefined` could turn into them only through its conversion
module.exports = function (argument) {
  return typeof argument == 'number' ? argument > -1 && 1 / argument < 0 : argument !== undefined;
};


/***/ },

/***/ 717
(__unused_webpack_module, exports) {


// eslint-disable-next-line es/no-object-getownpropertysymbols -- safe
exports.f = Object.getOwnPropertySymbols;


/***/ },

/***/ 823
(module) {


var $String = String;

module.exports = function (argument) {
  try {
    return $String(argument);
  } catch (error) {
    return 'Object';
  }
};


/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/concatenation wrap */
/******/ 	// wrap a concatenated module body as a lazy, memoized accessor; mod is
/******/ 	// set before the body runs so re-entrant calls (require cycles) observe
/******/ 	// the partial exports like Node.js
/******/ 	__webpack_require__.cw = (body) => {
/******/ 		var mod;
/******/ 		return () => {
/******/ 			if (body) {
/******/ 				var fn = body;
/******/ 				body = 0;
/******/ 				mod = { exports: {} };
/******/ 				fn.call(mod.exports, mod, mod.exports);
/******/ 			}
/******/ 			return mod.exports;
/******/ 		};
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	__webpack_require__.g = (function() {
/******/ 		if (typeof globalThis === 'object') return globalThis;
/******/ 		try {
/******/ 			return this || new Function('return this')();
/******/ 		} catch (e) {
/******/ 			if (typeof window === 'object') return window;
/******/ 		}
/******/ 	})();
/******/ 	
/************************************************************************/
let __webpack_exports__ = {};

// EXTERNAL MODULE: ./node_modules/core-js/internals/a-callable.js
const a_callable_namespaceFn = () => {
	return __webpack_require__(306);
};

// MODULE: ./node_modules/core-js/internals/a-possible-prototype.js
var a_possible_prototype_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var isPossiblePrototype = (is_possible_prototype_namespaceFn());

var $String = String;
var $TypeError = TypeError;

module.exports = function (argument) {
  if (isPossiblePrototype(argument)) return argument;
  throw new $TypeError("Can't set " + $String(argument) + ' as a prototype');
};

});

// MODULE: ./node_modules/core-js/internals/advance-string-index.js
var advance_string_index_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var charAt = (string_multibyte_namespaceFn().o);

// `AdvanceStringIndex` abstract operation
// https://tc39.es/ecma262/#sec-advancestringindex
module.exports = function (S, index, unicode) {
  return index + (unicode ? charAt(S, index).length || 1 : 1);
};

});

// MODULE: ./node_modules/core-js/internals/an-instance.js
var an_instance_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var isPrototypeOf = (object_is_prototype_of_namespaceFn());

var $TypeError = TypeError;

module.exports = function (it, Prototype) {
  if (isPrototypeOf(Prototype, it)) return it;
  throw new $TypeError('Incorrect invocation');
};

});

// MODULE: ./node_modules/core-js/internals/an-object.js
var an_object_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var isObject = (is_object_namespaceFn());

var $String = String;
var $TypeError = TypeError;

// `Assert: Type(argument) is Object`
module.exports = function (argument) {
  if (isObject(argument)) return argument;
  throw new $TypeError($String(argument) + ' is not an object');
};

});

// MODULE: ./node_modules/core-js/internals/array-from.js
var array_from_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var bind = (function_bind_context_namespaceFn());
var call = (function_call_namespaceFn());
var anObject = (an_object_namespaceFn());
var toObject = (to_object_namespaceFn());
var callWithSafeIterationClosing = (call_with_safe_iteration_closing_namespaceFn());
var isArrayIteratorMethod = (is_array_iterator_method_namespaceFn());
var isConstructor = (is_constructor_namespaceFn());
var lengthOfArrayLike = (length_of_array_like_namespaceFn());
var createProperty = (create_property_namespaceFn());
var setArrayLength = (array_set_length_namespaceFn());
var getIterator = (get_iterator_internal_namespaceFn());
var getIteratorMethod = (get_iterator_method_internal_namespaceFn());
var iteratorClose = (iterator_close_namespaceFn());
var doesNotExceedSafeInteger = (does_not_exceed_safe_integer_namespaceFn(1));

var $Array = Array;

// `Array.from` method implementation
// https://tc39.es/ecma262/#sec-array.from
module.exports = function from(arrayLike /* , mapfn = undefined, thisArg = undefined */) {
  var IS_CONSTRUCTOR = isConstructor(this);
  var argumentsLength = arguments.length;
  var mapfn = argumentsLength > 1 ? arguments[1] : undefined;
  var mapping = mapfn !== undefined;
  if (mapping) mapfn = bind(mapfn, argumentsLength > 2 ? arguments[2] : undefined);
  var O = toObject(arrayLike);
  var iteratorMethod = getIteratorMethod(arrayLike);
  var index = 0;
  var length, result, step, iterator, next, value;
  // if the target is not iterable or it's an array with the default iterator - use a simple case
  if (iteratorMethod !== undefined && !(this === $Array && isArrayIteratorMethod(iteratorMethod))) {
    result = IS_CONSTRUCTOR ? new this() : [];
    iterator = getIterator(arrayLike, iteratorMethod);
    next = iterator.next;
    while (!(step = anObject(call(next, iterator))).done) {
      value = mapping ? callWithSafeIterationClosing(iterator, mapfn, [step.value, index], true) : step.value;
      try {
        createProperty(result, index++, value);
        // the index of the next value should be checked before requesting it
        doesNotExceedSafeInteger(index + 1);
      } catch (error) {
        iteratorClose(iterator, 'throw', error);
      }
    }
  } else {
    length = lengthOfArrayLike(O);
    result = IS_CONSTRUCTOR ? new this(length) : $Array(length);
    for (;length > index; index++) {
      value = mapping ? mapfn(O[index], index) : O[index];
      createProperty(result, index, value);
      // array iterators check the length on each step
      if (iteratorMethod !== undefined) length = lengthOfArrayLike(O);
    }
  }
  setArrayLength(result, index);
  return result;
};

});

// MODULE: ./node_modules/core-js/internals/array-has-index.js
var array_has_index_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var $String = String;

// V8 3.31 - 4.6 (Chrome 41-46, io.js 1-3, Node 4-5) skips inherited indices
// beyond the length of a packed array when the key is a number.
// Introduced by the splice optimization in https://issues.chromium.org/42207024#comment5
// Removed from `in` in V8 4.7 by https://github.com/v8/v8/commit/3dc9b122fa9f7d551e05f5b9d7415bcfdcac92db
// V8 fixed the same check in its array methods separately in https://github.com/v8/v8/commit/01d228f3cd0125250bb94f1330f9c697568a4768
var NEEDS_STRING = true;
try {
  var array = [];
  var prototype = { 0: 1 };
  // eslint-disable-next-line es/no-object-setprototypeof -- detection
  var setPrototypeOf = Object.setPrototypeOf;
  if (setPrototypeOf) setPrototypeOf(array, prototype);
  // eslint-disable-next-line no-proto -- fallback for engines without Object.setPrototypeOf
  else array.__proto__ = prototype;
  // With both setters missing, the literal still inherits in V8. IE <= 10 treats __proto__ as an own key.
  NEEDS_STRING = '0' in array ? !(0 in array) : '0' in { __proto__: prototype };
} catch (error) { /* empty */ }

module.exports = function (object, index) {
  return (NEEDS_STRING ? $String(index) : index) in object;
};

});

// MODULE: ./node_modules/core-js/internals/array-includes.js
var array_includes_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var hasIndex = (array_has_index_namespaceFn());
var toIndexedObject = (to_indexed_object_namespaceFn());
var toAbsoluteIndex = (to_absolute_index_namespaceFn());
var lengthOfArrayLike = (length_of_array_like_namespaceFn());

// `Array.prototype.{ indexOf, includes }` methods implementation
var createMethod = function (IS_INCLUDES) {
  return function ($this, el, fromIndex) {
    var O = toIndexedObject($this);
    var length = lengthOfArrayLike(O);
    if (length === 0) return !IS_INCLUDES && -1;
    var index = toAbsoluteIndex(fromIndex, length);
    var value;
    // Array#includes uses SameValueZero equality algorithm
    // eslint-disable-next-line no-self-compare -- NaN check
    if (IS_INCLUDES && el !== el) while (length > index) {
      value = O[index++];
      // eslint-disable-next-line no-self-compare -- NaN check
      if (value !== value) return true;
    // Array#indexOf ignores holes, Array#includes - not
    } else for (;length > index; index++) {
      if ((IS_INCLUDES || hasIndex(O, index)) && O[index] === el) return IS_INCLUDES || index || 0;
    } return !IS_INCLUDES && -1;
  };
};

module.exports = {
  // `Array.prototype.includes` method
  // https://tc39.es/ecma262/#sec-array.prototype.includes
  includes: createMethod(true),
  // `Array.prototype.indexOf` method
  // https://tc39.es/ecma262/#sec-array.prototype.indexof
  q: createMethod(false)
};

});

// MODULE: ./node_modules/core-js/internals/array-method-has-species-support.js
var array_method_has_species_support_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var fails = (fails_namespaceFn());
var wellKnownSymbol = (well_known_symbol_namespaceFn());
var IS_CLOUDFLARE_OR_GAS = (environment_is_cloudflare_or_gas_namespaceFn());
var V8_VERSION = (environment_v8_version_namespaceFn());

var SPECIES = wellKnownSymbol('species');

module.exports = function (METHOD_NAME) {
  // We can't use this feature detection in V8 since it causes
  // deoptimization and serious performance degradation
  // https://github.com/zloirock/core-js/issues/677
  return (V8_VERSION ? V8_VERSION >= 51 : IS_CLOUDFLARE_OR_GAS) || !fails(function () {
    var array = [1];
    var constructor = array.constructor = {};
    constructor[SPECIES] = function (length) {
      // Rhino 1.9.0 - 1.9.2 passes 0 to the species constructor even when slice copies or splice deletes elements.
      // https://github.com/mozilla/rhino/blob/ae05f8160ee90d23e67e38fb5d4005771a2ace3f/rhino/src/main/java/org/mozilla/javascript/NativeArray.java#L1317-L1335
      // https://github.com/mozilla/rhino/blob/ae05f8160ee90d23e67e38fb5d4005771a2ace3f/rhino/src/main/java/org/mozilla/javascript/NativeArray.java#L1560
      // With no arguments, splice also discards the species result.
      // https://github.com/mozilla/rhino/issues/2589
      return { foo: METHOD_NAME === 'slice' || METHOD_NAME === 'splice' ? length : 1 };
    };
    return array[METHOD_NAME](Boolean).foo !== 1;
  });
};

});

// MODULE: ./node_modules/core-js/internals/array-method-is-strict.js
var array_method_is_strict_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var fails = (fails_namespaceFn());

module.exports = function (METHOD_NAME, argument) {
  var method = [][METHOD_NAME];
  return !!method && fails(function () {
    // eslint-disable-next-line no-useless-call -- required for testing
    method.call(null, argument || function () { return 1; }, 1);
  });
};

});

// MODULE: ./node_modules/core-js/internals/array-method-sets-positive-length.js
var array_method_sets_positive_length_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var apply = (function_apply_namespaceFn());
var setPrototypeOf = (object_set_prototype_of_namespaceFn());
var wellKnownSymbol = (well_known_symbol_namespaceFn());

var SPECIES = wellKnownSymbol('species');

// whether a native array method gives the species constructor a count and its result a `length` that are +0 or
// positive, not -0 and not skipped. The receiver has an element: some V8 versions keep -0 only while elements follow
// the start. It gets `constructor` through its prototype when possible: an own one would reset the V8 species
// protector, while IE <= 10 has no `setPrototypeOf`.
module.exports = function (method, args) {
  var count;
  var Constructor = function () { /* empty */ };
  Constructor[SPECIES] = function (length) {
    count = length;
    return {};
  };
  var array = [1];
  if (setPrototypeOf) setPrototypeOf(array, { constructor: Constructor });
  else array.constructor = Constructor;
  var result = apply(method, array, args);
  return 1 / count > 0 && 1 / result.length > 0;
};

});

// MODULE: ./node_modules/core-js/internals/array-set-length.js
var array_set_length_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var DESCRIPTORS = (descriptors_namespaceFn());
var isArray = (is_array_namespaceFn());

var $TypeError = TypeError;
// eslint-disable-next-line es/no-object-getownpropertydescriptor -- safe
var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;

// Safari < 13 does not throw an error in this case
var SILENT_ON_NON_WRITABLE_LENGTH_SET = DESCRIPTORS && !function () {
  // makes no sense without proper strict mode support
  if (this !== undefined) return true;
  try {
    // eslint-disable-next-line es/no-object-defineproperty -- safe
    Object.defineProperty([], 'length', { writable: false }).length = 1;
  } catch (error) {
    return error instanceof TypeError;
  }
}();

module.exports = SILENT_ON_NON_WRITABLE_LENGTH_SET ? function (O, length) {
  if (isArray(O) && !getOwnPropertyDescriptor(O, 'length').writable) {
    throw new $TypeError('Cannot set read only .length');
  } return O.length = length;
} : function (O, length) {
  return O.length = length;
};

});

// MODULE: ./node_modules/core-js/internals/array-slice-simple.js
var array_slice_simple_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var DESCRIPTORS = (descriptors_namespaceFn());
var createPropertyDescriptor = (create_property_descriptor_namespaceFn());

var $Array = Array;
// eslint-disable-next-line es/no-object-defineproperty -- guarded by DESCRIPTORS
var defineProperty = Object.defineProperty;

// Dense internal lists with normalized bounds. Avoid Array species and inherited index setters.
module.exports = function (list, start, end) {
  var k = start || 0;
  var fin = end === undefined ? list.length : end;
  var result = new $Array(fin > k ? fin - k : 0);
  for (var n = 0; k < fin; k++, n++) {
    var value = list[k];
    if (DESCRIPTORS && n in result) defineProperty(result, n, createPropertyDescriptor(0, value));
    else result[n] = value;
  }
  return result;
};

});

// MODULE: ./node_modules/core-js/internals/array-slice.js
var array_slice_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var uncurryThis = (function_uncurry_this_namespaceFn());

module.exports = uncurryThis([].slice);

});

// MODULE: ./node_modules/core-js/internals/array-sort.js
var array_sort_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var arraySlice = (array_slice_simple_namespaceFn());

var floor = Math.floor;

// Keep increments out of subscripting to avoid a Safari 5.1 DFG JIT bug.
var sortRange = function (array, comparefn, buffer, start, end) {
  var length = end - start;
  var i, j, element, middle;
  if (length < 8) {
    // insertion sort
    for (i = start + 1; i < end; i++) {
      element = array[i];
      j = i;
      while (j > start && comparefn(array[j - 1], element) > 0) {
        array[j] = array[j - 1];
        j--;
      }
      if (j !== i) array[j] = element;
    }
  } else {
    // merge sort
    length = floor(length / 2);
    middle = start + length;
    sortRange(array, comparefn, buffer, start, middle);
    sortRange(array, comparefn, buffer, middle, end);

    // Only the left half needs a copy. Once it is exhausted the rest is already in place.
    for (i = 0; i < length; i++) buffer[i] = array[start + i];
    i = 0;
    j = middle;
    while (i < length) {
      if (j === end || comparefn(buffer[i], array[j]) <= 0) {
        array[start] = buffer[i];
        i++;
      } else {
        array[start] = array[j];
        j++;
      }
      start++;
    }
  }
};

// Both the private list and the reusable buffer must have own elements before the first comparison.
module.exports = function (array, comparefn) {
  var length = array.length;
  var buffer = length < 8 ? undefined : arraySlice(array, 0, floor(length / 2));
  sortRange(array, comparefn, buffer, 0, length);
  return array;
};

});

// MODULE: ./node_modules/core-js/internals/array-species-constructor.js
var array_species_constructor_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var isArray = (is_array_namespaceFn());
var isConstructor = (is_constructor_namespaceFn());
var isObject = (is_object_namespaceFn());
var isPrototypeOf = (object_is_prototype_of_namespaceFn());
var wellKnownSymbol = (well_known_symbol_namespaceFn());

var SPECIES = wellKnownSymbol('species');
var $Array = Array;
var ArrayPrototype = $Array.prototype;

// `%Array%` of another realm: its `.prototype` is an array of that realm with `.constructor` pointing back
var isForeignArrayConstructor = function (C) {
  var prototype = C.prototype;
  return isArray(prototype) && prototype.constructor === C && !isPrototypeOf(ArrayPrototype, prototype);
};

// a part of `ArraySpeciesCreate` abstract operation
// https://tc39.es/ecma262/#sec-arrayspeciescreate
module.exports = function (originalArray) {
  var C;
  if (isArray(originalArray)) {
    C = originalArray.constructor;
    if (C !== $Array && isConstructor(C) && isForeignArrayConstructor(C)) C = undefined;
    else if (isObject(C)) {
      C = C[SPECIES];
      if (C === null) C = undefined;
    }
  } return C === undefined ? $Array : C;
};

});

// MODULE: ./node_modules/core-js/internals/call-with-safe-iteration-closing.js
var call_with_safe_iteration_closing_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var anObject = (an_object_namespaceFn());
var iteratorClose = (iterator_close_namespaceFn());

// call something on iterator step with safe closing on error
module.exports = function (iterator, fn, value, ENTRIES) {
  try {
    return ENTRIES ? fn(anObject(value)[0], value[1]) : fn(value);
  } catch (error) {
    iteratorClose(iterator, 'throw', error);
  }
};

});

// MODULE: ./node_modules/core-js/internals/check-correctness-of-iteration.js
var check_correctness_of_iteration_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var defineProperty = (object_define_property_namespaceFn().f);
var wellKnownSymbol = (well_known_symbol_namespaceFn());

var ITERATOR = wellKnownSymbol('iterator');
var SAFE_CLOSING = false;

try {
  var called = 0;
  var iteratorWithReturn = {
    next: function () {
      return { done: !!called++ };
    },
    'return': function () {
      SAFE_CLOSING = true;
    }
  };
  // eslint-disable-next-line unicorn/no-immediate-mutation -- ES3 syntax limitation
  iteratorWithReturn[ITERATOR] = function () {
    return this;
  };
  // eslint-disable-next-line es/no-array-from, no-throw-literal -- required for testing
  Array.from(iteratorWithReturn, function () { throw 2; });
} catch (error) { /* empty */ }

module.exports = function (exec, SKIP_CLOSING) {
  try {
    if (!SKIP_CLOSING && !SAFE_CLOSING) return false;
  } catch (error) { return false; } // workaround of old WebKit + `eval` bug
  var ITERATION_SUPPORT = false;
  var NEXT_REREAD = false;
  var STEP_ERRORS_CLOSING = false;
  var object = {};
  // V8 ~ Chrome < 65, Firefox < 60, Safari < 11 and ChakraCore read `next` on each step instead of once.
  // It also covers ChakraCore and Firefox < 45 calling `@@iterator` of a primitive with its wrapper object:
  // a direct check of that needs a temporary method on a built-in prototype, which deoptimizes the prototype
  try {
    object[ITERATOR] = function () {
      var iterator = {
        next: function () {
          var done = ITERATION_SUPPORT;
          ITERATION_SUPPORT = true;
          iterator.next = function () {
            NEXT_REREAD = true;
            return { done: true };
          };
          return { done: done, value: [{}, {}] };
        }
      };
      return iterator;
    };
    exec(object);
  } catch (error) { /* empty */ }
  // V8 ~ Chrome 51-53 and Rhino, and for some consumers modern V8 and Hermes,
  // incorrectly close the iterator on errors from IteratorStepValue
  // https://github.com/mozilla/rhino/issues/2627
  if (ITERATION_SUPPORT) try {
    object[ITERATOR] = function () {
      return {
        next: function () {
          // eslint-disable-next-line no-throw-literal -- required for testing
          return defineProperty({}, 'value', { get: function () { throw 1; } });
        },
        'return': function () {
          STEP_ERRORS_CLOSING = true;
        }
      };
    };
    exec(object);
  } catch (error) { /* empty */ }
  return ITERATION_SUPPORT && !NEXT_REREAD && !STEP_ERRORS_CLOSING;
};

});

// MODULE: ./node_modules/core-js/internals/classof-raw.js
var classof_raw_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var uncurryThis = (function_uncurry_this_namespaceFn());

var toString = uncurryThis({}.toString);
var stringSlice = uncurryThis(''.slice);

module.exports = function (it) {
  return stringSlice(toString(it), 8, -1);
};

});

// MODULE: ./node_modules/core-js/internals/classof.js
var classof_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var TO_STRING_TAG_SUPPORT = (to_string_tag_support_namespaceFn());
var isCallable = (is_callable_namespaceFn(1));
var classofRaw = (classof_raw_namespaceFn());
var wellKnownSymbol = (well_known_symbol_namespaceFn());

var TO_STRING_TAG = wellKnownSymbol('toStringTag');
var $Object = Object;

// ES3 wrong here
var CORRECT_ARGUMENTS = classofRaw(function () { return arguments; }()) === 'Arguments';

// fallback for IE11 Script Access Denied error
var tryGet = function (it, key) {
  try {
    return it[key];
  } catch (error) { /* empty */ }
};

// getting tag from ES6+ `Object.prototype.toString`
module.exports = TO_STRING_TAG_SUPPORT ? classofRaw : function (it) {
  var O, tag, result;
  return it === undefined ? 'Undefined' : it === null ? 'Null'
    // @@toStringTag case
    : typeof (tag = tryGet(O = $Object(it), TO_STRING_TAG)) == 'string' ? tag
    // builtinTag case
    : CORRECT_ARGUMENTS ? classofRaw(O)
    // ES3 arguments fallback
    : (result = classofRaw(O)) === 'Object' && isCallable(O.callee) ? 'Arguments' : result;
};

});

// MODULE: ./node_modules/core-js/internals/copy-constructor-properties.js
var copy_constructor_properties_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var hasOwn = (has_own_property_namespaceFn());
var ownKeys = (own_keys_namespaceFn());
var getOwnPropertyDescriptorModule = (object_get_own_property_descriptor_namespaceFn());
var definePropertyModule = (object_define_property_namespaceFn());

module.exports = function (target, source, exceptions) {
  var keys = ownKeys(source);
  var defineProperty = definePropertyModule.f;
  var getOwnPropertyDescriptor = getOwnPropertyDescriptorModule.f;
  for (var i = 0; i < keys.length; i++) {
    var key = keys[i];
    if (!hasOwn(target, key) && !(exceptions && hasOwn(exceptions, key))) {
      defineProperty(target, key, getOwnPropertyDescriptor(source, key));
    }
  }
};

});

// MODULE: ./node_modules/core-js/internals/correct-prototype-getter.js
var correct_prototype_getter_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var fails = (fails_namespaceFn());

module.exports = !fails(function () {
  var F = function () { /* empty */ };
  F.prototype.constructor = null;
  // eslint-disable-next-line es/no-object-getprototypeof -- required for testing
  return Object.getPrototypeOf(new F()) !== F.prototype;
});

});

// MODULE: ./node_modules/core-js/internals/create-non-enumerable-property.js
var create_non_enumerable_property_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var DESCRIPTORS = (descriptors_namespaceFn());
var definePropertyModule = (object_define_property_namespaceFn());
var createPropertyDescriptor = (create_property_descriptor_namespaceFn());

module.exports = DESCRIPTORS ? function (object, key, value) {
  return definePropertyModule.f(object, key, createPropertyDescriptor(1, value));
} : function (object, key, value) {
  object[key] = value;
  return object;
};

});

// MODULE: ./node_modules/core-js/internals/create-property-descriptor.js
var create_property_descriptor_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

module.exports = function (bitmap, value) {
  return {
    enumerable: !(bitmap & 1),
    configurable: !(bitmap & 2),
    writable: !(bitmap & 4),
    value: value
  };
};

});

// MODULE: ./node_modules/core-js/internals/create-property.js
var create_property_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var DESCRIPTORS = (descriptors_namespaceFn());
var definePropertyModule = (object_define_property_namespaceFn());
var createPropertyDescriptor = (create_property_descriptor_namespaceFn());

module.exports = function (object, key, value) {
  if (DESCRIPTORS) definePropertyModule.f(object, key, createPropertyDescriptor(0, value));
  else object[key] = value;
};

});

// MODULE: ./node_modules/core-js/internals/define-built-in-accessor.js
var define_built_in_accessor_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var makeBuiltIn = (make_built_in_namespaceFn());
var defineProperty = (object_define_property_namespaceFn());

module.exports = function (target, name, descriptor) {
  if (descriptor.get) makeBuiltIn(descriptor.get, name, { getter: true });
  if (descriptor.set) makeBuiltIn(descriptor.set, name, { setter: true });
  return defineProperty.f(target, name, descriptor);
};

});

// MODULE: ./node_modules/core-js/internals/define-built-in.js
var define_built_in_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var isCallable = (is_callable_namespaceFn(1));
var definePropertyModule = (object_define_property_namespaceFn());
var makeBuiltIn = (make_built_in_namespaceFn());
var defineGlobalProperty = (define_global_property_namespaceFn());

module.exports = function (O, key, value, options) {
  if (!options) options = {};
  var simple = options.enumerable;
  var name = options.name !== undefined ? options.name : key;
  if (isCallable(value)) makeBuiltIn(value, name, options);
  if (options.global) {
    if (simple) O[key] = value;
    else defineGlobalProperty(key, value);
  } else {
    try {
      if (options.unsafe) {
        if (O[key]) simple = true;
      // In IE8- assigning to an existing built-in preserves its non-enumerability.
      // In V8 `delete` switches built-ins to the slow dictionary mode.
      } else if (simple) delete O[key];
    } catch (error) { /* empty */ }
    if (simple) O[key] = value;
    else definePropertyModule.f(O, key, {
      value: value,
      enumerable: false,
      configurable: !options.nonConfigurable,
      writable: !options.nonWritable
    });
  } return O;
};

});

// MODULE: ./node_modules/core-js/internals/define-global-property.js
var define_global_property_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var globalThis = (global_this_namespaceFn());

// eslint-disable-next-line es/no-object-defineproperty -- safe
var defineProperty = Object.defineProperty;

module.exports = function (key, value) {
  try {
    defineProperty(globalThis, key, { value: value, configurable: true, writable: true });
  } catch (error) {
    globalThis[key] = value;
  } return value;
};

});

// EXTERNAL MODULE: ./node_modules/core-js/internals/delete-property-or-throw.js
const delete_property_or_throw_namespaceFn = () => {
	return __webpack_require__(606);
};

// MODULE: ./node_modules/core-js/internals/descriptors.js
var descriptors_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var fails = (fails_namespaceFn());

// Detect IE8's incomplete defineProperty implementation
module.exports = !fails(function () {
  // eslint-disable-next-line es/no-object-defineproperty -- required for testing
  return Object.defineProperty({}, 1, { get: function () { return 7; } })[1] !== 7;
});

});

// MODULE: ./node_modules/core-js/internals/document-create-element.js
var document_create_element_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var globalThis = (global_this_namespaceFn());
var isObject = (is_object_namespaceFn());

var document = globalThis.document;
// typeof document.createElement is 'object' in old IE
var EXISTS = isObject(document) && isObject(document.createElement);

module.exports = function (it) {
  return EXISTS ? document.createElement(it) : {};
};

});

// EXTERNAL MODULE: ./node_modules/core-js/internals/does-not-exceed-safe-integer.js
const does_not_exceed_safe_integer_namespaceFn = () => {
	return __webpack_require__(837);
};

// EXTERNAL MODULE: ./node_modules/core-js/internals/dom-exception-constants.js
const dom_exception_constants_namespaceFn = () => {
	return __webpack_require__(2);
};

// MODULE: ./node_modules/core-js/internals/enum-bug-keys.js
var enum_bug_keys_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

// IE8- don't enum bug keys
module.exports = [
  'constructor',
  'hasOwnProperty',
  'isPrototypeOf',
  'propertyIsEnumerable',
  'toLocaleString',
  'toString',
  'valueOf'
];

});

// MODULE: ./node_modules/core-js/internals/environment-ff-version.js
var environment_ff_version_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var userAgent = (environment_user_agent_namespaceFn());

var firefox = userAgent.match(/firefox\/(\d+)/i);

module.exports = !!firefox && +firefox[1];

});

// MODULE: ./node_modules/core-js/internals/environment-is-cloudflare-or-gas.js
var environment_is_cloudflare_or_gas_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var ENVIRONMENT = (environment_namespaceFn());

module.exports = ENVIRONMENT === 'CLOUDFLARE' || ENVIRONMENT === 'GAS';

});

// MODULE: ./node_modules/core-js/internals/environment-is-ie-or-edge.js
var environment_is_ie_or_edge_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var UA = (environment_user_agent_namespaceFn());

module.exports = /MSIE|Trident/.test(UA);

});

// MODULE: ./node_modules/core-js/internals/environment-is-node.js
var environment_is_node_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var ENVIRONMENT = (environment_namespaceFn());

module.exports = ENVIRONMENT === 'NODE';

});

// MODULE: ./node_modules/core-js/internals/environment-user-agent.js
var environment_user_agent_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var globalThis = (global_this_namespaceFn());

var navigator = globalThis.navigator;
var userAgent = navigator && navigator.userAgent;

module.exports = userAgent ? String(userAgent) : '';

});

// MODULE: ./node_modules/core-js/internals/environment-v8-version.js
var environment_v8_version_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var globalThis = (global_this_namespaceFn());
var userAgent = (environment_user_agent_namespaceFn());
var ENVIRONMENT = (environment_namespaceFn());

var process = globalThis.process;
var Deno = globalThis.Deno;
var versions = process && process.versions || Deno && Deno.version;
// Bun is based on JavaScriptCore, but reports a V8 version for compatibility with NodeJS
var v8 = versions && ENVIRONMENT !== 'BUN' && versions.v8;
var match, version;

if (v8) {
  match = v8.split('.');
  // in old Chrome, versions of V8 isn't V8 = Chrome / 10
  // but their correct versions are not interesting for us
  version = match[0] > 0 && match[0] < 4 ? 1 : +(match[0] + match[1]);
}

// BrowserFS NodeJS `process` polyfill incorrectly set `.v8` to `0.0`
// so check `userAgent` even if `.v8` exists, but 0
if (!version && userAgent && !/Ladybird\//.test(userAgent)) {
  match = userAgent.match(/Edge\/(\d+)/);
  if (!match || match[1] >= 74) {
    match = userAgent.match(/Chrome\/(\d+)/);
    if (match) version = +match[1];
  }
}

module.exports = version;

});

// MODULE: ./node_modules/core-js/internals/environment-webkit-version.js
var environment_webkit_version_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var userAgent = (environment_user_agent_namespaceFn());

var webkit = !/Ladybird\//.test(userAgent) && userAgent.match(/AppleWebKit\/(\d+)\./);

module.exports = !!webkit && +webkit[1];

});

// MODULE: ./node_modules/core-js/internals/environment.js
var environment_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

/* global Bun, Deno -- detection */
var globalThis = (global_this_namespaceFn());
var userAgent = (environment_user_agent_namespaceFn());
var classof = (classof_raw_namespaceFn());

var userAgentStartsWith = function (string) {
  return userAgent.slice(0, string.length) === string;
};

module.exports = (function () {
  if (userAgentStartsWith('Bun/')) return 'BUN';
  if (userAgentStartsWith('Cloudflare-Workers')) return 'CLOUDFLARE';
  if (userAgentStartsWith('Deno/')) return 'DENO';
  if (userAgentStartsWith('Node.js/')) return 'NODE';
  if (globalThis.Bun && typeof Bun.version == 'string') return 'BUN';
  if (globalThis.Deno && typeof Deno.version == 'object') return 'DENO';
  if (classof(globalThis.process) === 'process') return 'NODE';
  if (globalThis.window && globalThis.document) return 'BROWSER';
  if ('ScriptApp' in globalThis && 'Utilities' in globalThis) return 'GAS';
  return 'REST';
})();

});

// MODULE: ./node_modules/core-js/internals/error-stack-clear.js
var error_stack_clear_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var uncurryThis = (function_uncurry_this_namespaceFn());

var $Error = Error;
var indexOf = uncurryThis(''.indexOf);
var replace = uncurryThis(''.replace);
var stringSlice = uncurryThis(''.slice);

var TEST = (function (arg) { return String(new $Error(arg).stack); })('zxcasd');
// eslint-disable-next-line redos/no-vulnerable -- safe
var V8_OR_CHAKRA_STACK_ENTRY = /\n\s*at [^:]*:[^\n]*/;
var IS_V8_OR_CHAKRA_STACK = V8_OR_CHAKRA_STACK_ENTRY.test(TEST);
// Rhino has similar stack frames but no header.
var HAS_STACK_HEADER = indexOf(TEST, 'zxcasd') !== -1;

module.exports = function (stack, dropEntries, header) {
  if (IS_V8_OR_CHAKRA_STACK && typeof stack == 'string' && !$Error.prepareStackTrace) {
    // Lines in the exception name or message can look like stack frames.
    var index = -1;
    var start = 0;
    if (header && HAS_STACK_HEADER) while ((index = indexOf(header, '\n', index + 1)) !== -1) {
      start = indexOf(stack, '\n', start) + 1;
      if (!start) return stack;
    }
    var frames = start ? stringSlice(stack, start) : stack;
    while (dropEntries--) frames = replace(frames, V8_OR_CHAKRA_STACK_ENTRY, '');
    return start ? stringSlice(stack, 0, start) + frames : frames;
  } return stack;
};

// Without captureStackTrace the cause wrapper formats the stack before DOMException can set the name.
module.exports.UnwrappedError = $Error.captureStackTrace ? undefined : $Error;

});

// MODULE: ./node_modules/core-js/internals/error-stack-install.js
var error_stack_install_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var createNonEnumerableProperty = (create_non_enumerable_property_namespaceFn());
var clearErrorStack = (error_stack_clear_namespaceFn());
var ERROR_STACK_INSTALLABLE = (error_stack_installable_namespaceFn());

// non-standard V8
// eslint-disable-next-line es/no-nonstandard-error-properties -- safe
var captureStackTrace = Error.captureStackTrace;

module.exports = function (error, C, dropEntries) {
  if (ERROR_STACK_INSTALLABLE) {
    if (captureStackTrace) captureStackTrace(error, C);
    else createNonEnumerableProperty(error, 'stack', clearErrorStack(error.stack, dropEntries));
  }
};

});

// MODULE: ./node_modules/core-js/internals/error-stack-installable.js
var error_stack_installable_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var fails = (fails_namespaceFn());
var createPropertyDescriptor = (create_property_descriptor_namespaceFn());

module.exports = !fails(function () {
  var error = new Error('a');
  if (!('stack' in error)) return true;
  // eslint-disable-next-line es/no-object-defineproperty -- safe
  Object.defineProperty(error, 'stack', createPropertyDescriptor(1, 7));
  return error.stack !== 7;
});

});

// MODULE: ./node_modules/core-js/internals/error-to-string.js
var error_to_string_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var DESCRIPTORS = (descriptors_namespaceFn());
var fails = (fails_namespaceFn());
var anObject = (an_object_namespaceFn());
var normalizeStringArgument = (normalize_string_argument_namespaceFn());

var nativeErrorToString = Error.prototype.toString;

var INCORRECT_TO_STRING = fails(function () {
  if (DESCRIPTORS) {
    // Chrome 32- incorrectly call accessor
    // eslint-disable-next-line es/no-object-create, es/no-object-defineproperty -- safe
    var object = Object.create(Object.defineProperty({}, 'name', { get: function () {
      return this === object;
    } }));
    if (nativeErrorToString.call(object) !== 'true') return true;
  }
  // FF10- does not properly handle non-strings
  return nativeErrorToString.call({ message: 1, name: 2 }) !== '2: 1'
    // IE8 does not properly handle defaults
    || nativeErrorToString.call({}) !== 'Error';
});

module.exports = INCORRECT_TO_STRING ? function toString() {
  var O = anObject(this);
  var name = normalizeStringArgument(O.name, 'Error');
  var message = normalizeStringArgument(O.message);
  return !name ? message : !message ? name : name + ': ' + message;
} : nativeErrorToString;

});

// MODULE: ./node_modules/core-js/internals/export.js
var export_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var globalThis = (global_this_namespaceFn());
var getOwnPropertyDescriptor = (object_get_own_property_descriptor_namespaceFn().f);
var createNonEnumerableProperty = (create_non_enumerable_property_namespaceFn());
var defineBuiltIn = (define_built_in_namespaceFn());
var defineGlobalProperty = (define_global_property_namespaceFn());
var copyConstructorProperties = (copy_constructor_properties_namespaceFn());
var isForced = (is_forced_namespaceFn());
var isObject = (is_object_namespaceFn());

/*
  options.target          - name of the target object
  options.global          - target is the global object
  options.stat            - export as static methods of target
  options.proto           - export as prototype methods of target
  options.real            - real prototype method for the `pure` version
  options.forced          - export even if the native feature is available
  options.bind            - bind methods to the target, required for the `pure` version
  options.wrap            - wrap constructors to preventing global pollution, required for the `pure` version
  options.constructor     - the export is a constructor with a non-writable .prototype, otherwise .prototype is set to undefined
  options.unsafe          - use the simple assignment of property instead of defineProperty
  options.sham            - add a flag to not completely full polyfills
  options.enumerable      - export as enumerable property
  options.nonConfigurable - export as non-configurable property
  options.nonWritable     - export as non-writable property
  options.dontCallGetSet  - prevent calling a getter on target
  options.name            - the .name of the function if it does not match the key
  options.arity           - the .length of the function if it does not match its parameters
*/
module.exports = function (options, source) {
  var TARGET = options.target;
  var GLOBAL = options.global;
  var STATIC = options.stat;
  var FORCED, target, key, targetProperty, sourceProperty, descriptor;
  if (GLOBAL) {
    target = globalThis;
  } else if (STATIC) {
    target = globalThis[TARGET] || defineGlobalProperty(TARGET, {});
  } else {
    target = globalThis[TARGET] && globalThis[TARGET].prototype;
  }
  if (target) for (key in source) {
    sourceProperty = source[key];
    if (options.dontCallGetSet) {
      descriptor = getOwnPropertyDescriptor(target, key);
      targetProperty = descriptor && descriptor.value;
    } else targetProperty = target[key];
    FORCED = isForced(GLOBAL ? key : TARGET + (STATIC ? '.' : '#') + key, options.forced);
    // contained in target
    if (!FORCED && targetProperty !== undefined) {
      if (typeof sourceProperty == typeof targetProperty) continue;
      if (isObject(sourceProperty) && isObject(targetProperty)) copyConstructorProperties(sourceProperty, targetProperty);
    }
    // add a flag to not completely full polyfills
    if (options.sham || (targetProperty && targetProperty.sham)) {
      createNonEnumerableProperty(sourceProperty, 'sham', true);
    }
    defineBuiltIn(target, key, sourceProperty, options);
  }
};

});

// MODULE: ./node_modules/core-js/internals/fails.js
var fails_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

module.exports = function (exec) {
  try {
    return !!exec();
  } catch (error) {
    return true;
  }
};

});

// MODULE: ./node_modules/core-js/internals/fix-regexp-well-known-symbol-logic.js
var fix_regexp_well_known_symbol_logic_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

// TODO: Remove from `core-js@4` since it's moved to entry points
(es_regexp_exec_namespaceFn());
var call = (function_call_namespaceFn());
var defineBuiltIn = (define_built_in_namespaceFn());
var getOwnPropertyDescriptor = (object_get_own_property_descriptor_namespaceFn().f);
var hasOwn = (has_own_property_namespaceFn());
var hasInternalState = (internal_state_namespaceFn().has);
var isSharedLegacyExec = (regexp_exec_abstract_namespaceFn().isSharedLegacyExec);
var UNSUPPORTED_Y = (regexp_sticky_helpers_namespaceFn().UNSUPPORTED_Y);
var fails = (fails_namespaceFn());
var wellKnownSymbol = (well_known_symbol_namespaceFn());

var SPECIES = wellKnownSymbol('species');
var RegExpPrototype = RegExp.prototype;
// read the installed wrapper after `es.regexp.exec` so a pre-cached `internals/regexp-exec` does not diverge
var regexpExec = RegExpPrototype.exec;

// Firefox 49-52 accepts a symbol in the RegExpCreate fallback of match and search.
// eslint-disable-next-line unicorn/consistent-function-style -- Babel reads the typeof directive on declarations
function hasCorrectSymbolFallback(method, symbol) {
  '@babel/helpers - typeof';
  if (typeof symbol != 'symbol') return true;
  try {
    ''[method](symbol);
  } catch (error) {
    return error instanceof TypeError;
  }
  return false;
}

module.exports = function (KEY, exec, FORCED, STRING_FORCED, REGEXP_FORCED) {
  var SYMBOL = wellKnownSymbol(KEY);

  var DELEGATES_TO_SYMBOL = !fails(function () {
    // String methods call symbol-named RegExp methods
    var O = {};
    // eslint-disable-next-line unicorn/no-immediate-mutation -- ES3 syntax limitation
    O[SYMBOL] = function () { return 7; };
    return ''[KEY](O) !== 7;
  });

  var DELEGATES_TO_EXEC = DELEGATES_TO_SYMBOL && !fails(function () {
    // Symbol-named RegExp methods call .exec
    var execCalled = false;
    var re = /a/;

    if (KEY === 'split') {
      // We can't use real regex here since it causes deoptimization
      // and serious performance degradation in V8
      // https://github.com/zloirock/core-js/issues/306
      // RegExp[@@split] doesn't call the regex's exec method, but first creates
      // a new one. We need to return the patched regex when creating the new one.
      var constructor = {};
      // eslint-disable-next-line unicorn/no-immediate-mutation -- ES3 syntax limitation
      constructor[SPECIES] = function () { return re; };
      re = { constructor: constructor, flags: '' };
      // eslint-disable-next-line unicorn/no-immediate-mutation -- ES3 syntax limitation
      re[SYMBOL] = /./[SYMBOL];
    }

    re.exec = function () {
      execCalled = true;
      return null;
    };

    re[SYMBOL]('');
    return !execCalled;
  });

  FORCED = !DELEGATES_TO_SYMBOL || !DELEGATES_TO_EXEC || FORCED;

  // V8 5.0-6.3 (match, search), V8 5.0-5.9 (split, replace), Firefox 49 (search, split, replace),
  // and Safari 10-13 (replace) call `null` well-known symbol methods instead of treating them as `undefined`.
  var NULL_METHOD_BUG = !FORCED && fails(function () {
    var O = {};
    // eslint-disable-next-line unicorn/no-immediate-mutation -- ES3 syntax limitation
    O[SYMBOL] = null;
    ''[KEY](O);
  });

  var SYMBOL_FALLBACK_BUG = !FORCED && (KEY === 'match' || KEY === 'search') && !hasCorrectSymbolFallback(KEY, SYMBOL);

  var REPLACE_STRING = FORCED || STRING_FORCED || NULL_METHOD_BUG || SYMBOL_FALLBACK_BUG;
  var REPLACE_REGEXP = FORCED || REGEXP_FORCED;

  if (REPLACE_STRING || REPLACE_REGEXP) {
    var nativeRegExpMethod = /./[SYMBOL];
    var methods = exec(SYMBOL, ''[KEY], function (nativeMethod, regexp, str, arg2) {
      var $exec = regexp.exec;
      if (DELEGATES_TO_EXEC) {
        // The native String method would delegate back to this polyfill.
        if ($exec === regexpExec || $exec === RegExpPrototype.exec) {
          return { done: true, value: call(nativeRegExpMethod, regexp, str, arg2) };
        }
      } else if (
        ($exec === regexpExec || (isSharedLegacyExec($exec) && !hasOwn(regexp, 'exec'))) &&
        !hasInternalState(regexp) &&
        (UNSUPPORTED_Y || !regexp.sticky)
      ) {
        // a native method that skips `exec` runs the engine matcher, so a regexp with the state of the emulated
        // `dotAll`, `sticky` or named groups, a patched `RegExp.prototype.exec` and a native sticky regexp,
        // whose `lastIndex` old engines ignore here, take the full path; an inherited older core-js wrapper
        // with shared `internal-state` keeps the fast path for plain regexps
        var value = DELEGATES_TO_SYMBOL ? call(nativeRegExpMethod, regexp, str, arg2) : call(nativeMethod, str, regexp, arg2);
        return { done: true, value: value };
      }
      return { done: false };
    }, !DELEGATES_TO_SYMBOL, !REPLACE_REGEXP && !NULL_METHOD_BUG && !SYMBOL_FALLBACK_BUG, DELEGATES_TO_EXEC);

    // Keep the working half of the protocol when only one method is broken.
    if (REPLACE_STRING) defineBuiltIn(String.prototype, KEY, methods[0]);
    if (REPLACE_REGEXP) defineBuiltIn(RegExpPrototype, SYMBOL, methods[1], {
      // In Rhino 1.7.13-1.9.3, redefining a symbol method with defineProperty can prevent later assignments.
      unsafe: REGEXP_FORCED && (getOwnPropertyDescriptor(RegExpPrototype, SYMBOL) || {}).writable
    });
  }
};

});

// MODULE: ./node_modules/core-js/internals/function-apply.js
var function_apply_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var NATIVE_BIND = (function_bind_native_namespaceFn());

var FunctionPrototype = Function.prototype;
var apply = FunctionPrototype.apply;
var call = FunctionPrototype.call;

// eslint-disable-next-line es/no-function-prototype-bind, es/no-reflect -- safe
module.exports = typeof Reflect == 'object' && Reflect.apply || (NATIVE_BIND ? call.bind(apply) : function () {
  return call.apply(apply, arguments);
});

});

// MODULE: ./node_modules/core-js/internals/function-bind-context.js
var function_bind_context_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var uncurryThis = (function_uncurry_this_clause_namespaceFn());
var aCallable = (a_callable_namespaceFn(1));
var NATIVE_BIND = (function_bind_native_namespaceFn());

var bind = uncurryThis(uncurryThis.bind);

// optional / simple context binding
module.exports = function (fn, that) {
  aCallable(fn);
  return that === undefined ? fn : NATIVE_BIND ? bind(fn, that) : function (/* ...args */) {
    return fn.apply(that, arguments);
  };
};

});

// MODULE: ./node_modules/core-js/internals/function-bind-native.js
var function_bind_native_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var fails = (fails_namespaceFn());

module.exports = !fails(function () {
  // eslint-disable-next-line es/no-function-prototype-bind -- safe
  var test = function () { /* empty */ }.bind();
  // eslint-disable-next-line no-prototype-builtins -- safe
  return typeof test != 'function' || test.hasOwnProperty('prototype');
});

});

// MODULE: ./node_modules/core-js/internals/function-call.js
var function_call_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var NATIVE_BIND = (function_bind_native_namespaceFn());

var call = Function.prototype.call;
// eslint-disable-next-line es/no-function-prototype-bind -- safe
module.exports = NATIVE_BIND ? call.bind(call) : function () {
  return call.apply(call, arguments);
};

});

// MODULE: ./node_modules/core-js/internals/function-name.js
var function_name_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var DESCRIPTORS = (descriptors_namespaceFn());
var hasOwn = (has_own_property_namespaceFn());

var FunctionPrototype = Function.prototype;
// eslint-disable-next-line es/no-object-getownpropertydescriptor -- safe
var getDescriptor = DESCRIPTORS && Object.getOwnPropertyDescriptor;

var EXISTS = hasOwn(FunctionPrototype, 'name');
// additional protection from minified / mangled / dropped function names
var PROPER = EXISTS && function something() { /* empty */ }.name === 'something';
var CONFIGURABLE = EXISTS && (!DESCRIPTORS || (DESCRIPTORS && getDescriptor(FunctionPrototype, 'name').configurable));

module.exports = {
  EXISTS: EXISTS,
  z: PROPER,
  i: CONFIGURABLE
};

});

// MODULE: ./node_modules/core-js/internals/function-uncurry-this-accessor.js
var function_uncurry_this_accessor_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var uncurryThis = (function_uncurry_this_namespaceFn());
var aCallable = (a_callable_namespaceFn(1));

module.exports = function (object, key, method) {
  try {
    // eslint-disable-next-line es/no-object-getownpropertydescriptor -- safe
    return uncurryThis(aCallable(Object.getOwnPropertyDescriptor(object, key)[method]));
  } catch (error) { /* empty */ }
};

});

// MODULE: ./node_modules/core-js/internals/function-uncurry-this-clause.js
var function_uncurry_this_clause_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var classofRaw = (classof_raw_namespaceFn());
var uncurryThis = (function_uncurry_this_namespaceFn());

module.exports = function (fn) {
  // Nashorn bug:
  //   https://github.com/zloirock/core-js/issues/1128
  //   https://github.com/zloirock/core-js/issues/1130
  if (classofRaw(fn) === 'Function') return uncurryThis(fn);
};

});

// MODULE: ./node_modules/core-js/internals/function-uncurry-this.js
var function_uncurry_this_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var NATIVE_BIND = (function_bind_native_namespaceFn());

var FunctionPrototype = Function.prototype;
var call = FunctionPrototype.call;
// eslint-disable-next-line es/no-function-prototype-bind -- safe
var uncurryThisWithBind = NATIVE_BIND && FunctionPrototype.bind.bind(call);

module.exports = NATIVE_BIND ? uncurryThisWithBind : function (fn) {
  return function () {
    return call.apply(fn, arguments);
  };
};

});

// MODULE: ./node_modules/core-js/internals/get-built-in-node-module.js
var get_built_in_node_module_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

/* global __webpack_require__ -- webpack */
var globalThis = (global_this_namespaceFn());
var call = (function_call_namespaceFn());
var IS_NODE = (environment_is_node_namespaceFn());

module.exports = function (name) {
  if (IS_NODE) {
    try {
      return globalThis.process.getBuiltinModule(name);
    } catch (error) { /* empty */ }
    try {
      return globalThis.process.mainModule.require(name);
    } catch (error) { /* empty */ }
    try {
      // a CommonJS module imported from ESM has no `process.mainModule`
      // Referencing module here makes webpack 4 install accessors that IE8- cannot define.
      if (false) // removed by dead control flow
{}
    } catch (error) { /* empty */ }
    try {
      // old Node REPL and `node -e` have global `require`, but no `mainModule`
      // eslint-disable-next-line no-new-func -- safe
      return Function('return require("' + name + '")')();
    } catch (error) { /* empty */ }
  }
};

});

// MODULE: ./node_modules/core-js/internals/get-built-in.js
var get_built_in_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var globalThis = (global_this_namespaceFn());
var isCallable = (is_callable_namespaceFn(1));

var aFunction = function (argument) {
  return isCallable(argument) ? argument : undefined;
};

module.exports = function (namespace, method) {
  return arguments.length < 2 ? aFunction(globalThis[namespace]) : globalThis[namespace] && globalThis[namespace][method];
};

});

// MODULE: ./node_modules/core-js/internals/get-iterator-internal.js
var get_iterator_internal_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var call = (function_call_namespaceFn());
var isCallable = (is_callable_namespaceFn(1));
var anObject = (an_object_namespaceFn());
var tryToString = (try_to_string_namespaceFn(1));
var getIteratorMethod = (get_iterator_method_internal_namespaceFn());

var $TypeError = TypeError;

module.exports = function (argument, usingIterator) {
  var iteratorMethod = arguments.length < 2 ? getIteratorMethod(argument) : usingIterator;
  if (isCallable(iteratorMethod)) return anObject(call(iteratorMethod, argument));
  throw new $TypeError(tryToString(argument) + ' is not iterable');
};

});

// MODULE: ./node_modules/core-js/internals/get-iterator-method-internal.js
var get_iterator_method_internal_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var classof = (classof_raw_namespaceFn());
var isNullOrUndefined = (is_null_or_undefined_namespaceFn(1));
var getMethod = (get_method_namespaceFn(1));
var wellKnownSymbol = (well_known_symbol_namespaceFn());
var USE_SYMBOL_AS_UID = (use_symbol_as_uid_namespaceFn());

var ITERATOR = wellKnownSymbol('iterator');
var ArrayPrototype = Array.prototype;

module.exports = function (it) {
  if (!isNullOrUndefined(it)) {
    var method = getMethod(it, ITERATOR);
    if (method !== undefined) return method;
    // the string key replaces the symbol only in engines without native symbols
    if (!USE_SYMBOL_AS_UID) method = getMethod(it, '@@iterator');
    return method !== undefined ? method : (classof(it) === 'Arguments' ? ArrayPrototype[ITERATOR] : undefined);
  }
};

});

// EXTERNAL MODULE: ./node_modules/core-js/internals/get-method.js
const get_method_namespaceFn = () => {
	return __webpack_require__(966);
};

// MODULE: ./node_modules/core-js/internals/get-substitution.js
var get_substitution_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var uncurryThis = (function_uncurry_this_namespaceFn());
var toObject = (to_object_namespaceFn());
var toString = (to_string_namespaceFn());

var charAt = uncurryThis(''.charAt);
var indexOf = uncurryThis(''.indexOf);
var stringSlice = uncurryThis(''.slice);

// `GetSubstitution` abstract operation
// https://tc39.es/ecma262/#sec-getsubstitution
// the template is parsed without a regexp - it would be observable via a patched `RegExp.prototype.exec`
// and the legacy static `RegExp` properties
module.exports = function (matched, str, position, captures, namedCaptures, replacement) {
  var m = captures.length;
  var result = '';
  var index = 0;
  var start, ch, next, n, end, capture;
  if (namedCaptures !== undefined) namedCaptures = toObject(namedCaptures);
  while ((start = indexOf(replacement, '$', index)) !== -1) {
    if (start > index) result += stringSlice(replacement, index, start);
    ch = charAt(replacement, start + 1);
    index = start + 2;
    if (ch === '$') result += '$';
    else if (ch === '&') result += matched;
    else if (ch === '`') result += stringSlice(str, 0, position);
    else if (ch === "'") result += stringSlice(str, position + matched.length);
    else if (ch === '<' && namedCaptures !== undefined) {
      end = indexOf(replacement, '>', index);
      if (end === -1) {
        // without a closing bracket, the rest of the template has no named references
        namedCaptures = undefined;
        result += '$<';
      } else {
        capture = namedCaptures[stringSlice(replacement, index, end)];
        index = end + 1;
        if (capture !== undefined) result += toString(capture);
      }
    } else if (ch >= '0' && ch <= '9') {
      n = +ch;
      // two digits exceeding the number of captures are one digit followed by a literal digit
      if (n * 10 <= m) {
        next = charAt(replacement, index);
        if (next >= '0' && next <= '9' && n * 10 + +next <= m) {
          n = n * 10 + +next;
          ch += next;
          index++;
        }
      }
      if (n === 0 || n > m) result += '$' + ch;
      else if (captures[n - 1] !== undefined) result += captures[n - 1];
    } else {
      result += '$';
      index = start + 1;
    }
  }
  if (index < replacement.length) result += index ? stringSlice(replacement, index) : replacement;
  return result;
};

});

// MODULE: ./node_modules/core-js/internals/global-this.js
var global_this_namespaceFn = /*#__PURE__*/__webpack_require__.cw(function(module) {

var check = function (it) {
  return it && it.Math === Math && it;
};

// https://github.com/zloirock/core-js/issues/86#issuecomment-115759028
module.exports =
  // eslint-disable-next-line es/no-global-this -- safe
  check(typeof globalThis == 'object' && globalThis) ||
  check(typeof window == 'object' && window) ||
  // eslint-disable-next-line no-restricted-globals -- safe
  check(typeof self == 'object' && self) ||
  check(typeof __webpack_require__.g == 'object' && __webpack_require__.g) ||
  check(typeof this == 'object' && this) ||
  // eslint-disable-next-line no-new-func -- fallback
  (function () { return this; })() || Function('return this')();

});

// MODULE: ./node_modules/core-js/internals/has-own-property.js
var has_own_property_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var uncurryThis = (function_uncurry_this_namespaceFn());
var requireObjectCoercible = (require_object_coercible_namespaceFn());

// Rhino 1.7.15-1.9.3 `Object.hasOwn` rejects primitives.
// Use `hasOwnProperty` to avoid feature detection in this widely used helper.
var hasOwnProperty = uncurryThis({}.hasOwnProperty);

// `HasOwnProperty` abstract operation
// https://tc39.es/ecma262/#sec-hasownproperty
module.exports = function hasOwn(it, key) {
  // `hasOwnProperty` boxes primitives but can convert the key before checking `this`.
  return hasOwnProperty(requireObjectCoercible(it), key);
};

});

// MODULE: ./node_modules/core-js/internals/hidden-keys.js
var hidden_keys_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

// TODO: Remove the fallback in `core-js@4`
module.exports = Object.create ? Object.create(null) : {};

});

// MODULE: ./node_modules/core-js/internals/html.js
var html_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var getBuiltIn = (get_built_in_namespaceFn());

module.exports = getBuiltIn('document', 'documentElement');

});

// MODULE: ./node_modules/core-js/internals/ie8-dom-define.js
var ie8_dom_define_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var DESCRIPTORS = (descriptors_namespaceFn());
var fails = (fails_namespaceFn());
var createElement = (document_create_element_namespaceFn());

// Thanks to IE8 for its funny defineProperty
module.exports = !DESCRIPTORS && !fails(function () {
  // eslint-disable-next-line es/no-object-defineproperty -- required for testing
  return Object.defineProperty(createElement('div'), 'a', {
    get: function () { return 7; }
  }).a !== 7;
});

});

// MODULE: ./node_modules/core-js/internals/indexed-object.js
var indexed_object_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var uncurryThis = (function_uncurry_this_namespaceFn());
var fails = (fails_namespaceFn());
var classof = (classof_raw_namespaceFn());

var $Object = Object;
var split = uncurryThis(''.split);

// fallback for non-array-like ES3 and non-enumerable old V8 strings
module.exports = fails(function () {
  // throws an error in rhino, see https://github.com/mozilla/rhino/issues/346
  // eslint-disable-next-line no-prototype-builtins -- safe
  return !$Object('z').propertyIsEnumerable(0);
}) ? function (it) {
  return classof(it) === 'String' ? split(it, '') : $Object(it);
} : $Object;

});

// MODULE: ./node_modules/core-js/internals/inherit-if-required.js
var inherit_if_required_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var isCallable = (is_callable_namespaceFn(1));
var isObject = (is_object_namespaceFn());
var setPrototypeOf = (object_set_prototype_of_namespaceFn());

// makes subclassing work correct for wrapped built-ins
module.exports = function ($this, dummy, Wrapper) {
  var NewTarget, NewTargetPrototype;
  if (
    // it can work only with native `setPrototypeOf`
    setPrototypeOf &&
    // we haven't completely correct pre-ES6 way for getting `new.target`, so use this
    isCallable(NewTarget = dummy.constructor) &&
    NewTarget !== Wrapper &&
    isObject(NewTargetPrototype = NewTarget.prototype) &&
    NewTargetPrototype !== Wrapper.prototype
  ) setPrototypeOf($this, NewTargetPrototype);
  return $this;
};

});

// MODULE: ./node_modules/core-js/internals/inspect-source.js
var inspect_source_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var uncurryThis = (function_uncurry_this_namespaceFn());
var isCallable = (is_callable_namespaceFn(1));
var store = (shared_store_namespaceFn());

var functionToString = uncurryThis(Function.toString);

// this helper broken in `core-js@3.4.1-3.4.4`, so we can't use `shared` helper
if (!isCallable(store.inspectSource)) {
  store.inspectSource = function (it) {
    return functionToString(it);
  };
}

module.exports = store.inspectSource;

});

// MODULE: ./node_modules/core-js/internals/install-error-cause.js
var install_error_cause_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var isObject = (is_object_namespaceFn());
var createNonEnumerableProperty = (create_non_enumerable_property_namespaceFn());

// `InstallErrorCause` abstract operation
// https://tc39.es/ecma262/#sec-installerrorcause
module.exports = function (O, options) {
  if (isObject(options) && 'cause' in options) {
    createNonEnumerableProperty(O, 'cause', options.cause);
  }
};

});

// MODULE: ./node_modules/core-js/internals/internal-state.js
var internal_state_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var NATIVE_WEAK_MAP = (weak_map_basic_detection_namespaceFn());
var globalThis = (global_this_namespaceFn());
var isObject = (is_object_namespaceFn());
var createNonEnumerableProperty = (create_non_enumerable_property_namespaceFn());
var hasOwn = (has_own_property_namespaceFn());
var shared = (shared_store_namespaceFn());
var sharedKey = (shared_key_namespaceFn());
var hiddenKeys = (hidden_keys_namespaceFn());

var OBJECT_ALREADY_INITIALIZED = 'Object already initialized';
var TypeError = globalThis.TypeError;
var WeakMap = globalThis.WeakMap;
var set, get, has;

var enforce = function (it) {
  return has(it) ? get(it) : set(it, {});
};

var getterFor = function (TYPE) {
  return function (it) {
    var state;
    if (!isObject(it) || (state = get(it)).type !== TYPE) {
      throw new TypeError('Incompatible receiver, ' + TYPE + ' required');
    } return state;
  };
};

if (NATIVE_WEAK_MAP || shared.state) {
  var store = shared.state || (shared.state = new WeakMap());
  /* eslint-disable no-self-assign -- prototype methods protection */
  store.get = store.get;
  store.has = store.has;
  store.set = store.set;
  /* eslint-enable no-self-assign -- prototype methods protection */
  set = function (it, metadata) {
    if (store.has(it)) throw new TypeError(OBJECT_ALREADY_INITIALIZED);
    metadata.facade = it;
    store.set(it, metadata);
    return metadata;
  };
  get = function (it) {
    return store.get(it) || {};
  };
  has = function (it) {
    return store.has(it);
  };
} else {
  var STATE = sharedKey('state');
  hiddenKeys[STATE] = true;
  set = function (it, metadata) {
    if (hasOwn(it, STATE)) throw new TypeError(OBJECT_ALREADY_INITIALIZED);
    metadata.facade = it;
    createNonEnumerableProperty(it, STATE, metadata);
    return metadata;
  };
  get = function (it) {
    return hasOwn(it, STATE) ? it[STATE] : {};
  };
  has = function (it) {
    return hasOwn(it, STATE);
  };
}

module.exports = {
  set: set,
  get: get,
  has: has,
  enforce: enforce,
  getterFor: getterFor
};

});

// MODULE: ./node_modules/core-js/internals/is-array-iterator-method.js
var is_array_iterator_method_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var wellKnownSymbol = (well_known_symbol_namespaceFn());
var Iterators = (iterators_namespaceFn(1));

var ITERATOR = wellKnownSymbol('iterator');
var ArrayPrototype = Array.prototype;

// check on default Array iterator
module.exports = function (it) {
  return it !== undefined && (Iterators.Array === it || ArrayPrototype[ITERATOR] === it);
};

});

// MODULE: ./node_modules/core-js/internals/is-array.js
var is_array_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var classof = (classof_raw_namespaceFn());

// `IsArray` abstract operation
// https://tc39.es/ecma262/#sec-isarray
// eslint-disable-next-line es/no-array-isarray -- safe
module.exports = Array.isArray || function isArray(argument) {
  return classof(argument) === 'Array';
};

});

// EXTERNAL MODULE: ./node_modules/core-js/internals/is-callable.js
const is_callable_namespaceFn = () => {
	return __webpack_require__(901);
};

// MODULE: ./node_modules/core-js/internals/is-constructor.js
var is_constructor_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var uncurryThis = (function_uncurry_this_namespaceFn());
var fails = (fails_namespaceFn());
var isCallable = (is_callable_namespaceFn(1));
var classof = (classof_namespaceFn());
var getBuiltIn = (get_built_in_namespaceFn());
var inspectSource = (inspect_source_namespaceFn());

var noop = function () { /* empty */ };
var constructTarget = noop;
var construct = getBuiltIn('Reflect', 'construct');
var constructorRegExp = /^\s*(?:class|function)\b/;
var exec = uncurryThis(constructorRegExp.exec);
var INCORRECT_TO_STRING = !constructorRegExp.test(noop);

var isConstructorModern = function isConstructor(argument) {
  if (!isCallable(argument)) return false;
  try {
    construct(constructTarget, [], argument);
    return true;
  } catch (error) {
    return false;
  }
};

var isConstructorLegacy = function isConstructor(argument) {
  if (!isCallable(argument)) return false;
  switch (classof(argument)) {
    case 'AsyncFunction':
    case 'GeneratorFunction':
    case 'AsyncGeneratorFunction': return false;
  }
  try {
    // we can't check .prototype since constructors produced by .bind haven't it
    // `Function#toString` throws on some built-it function in some legacy engines
    // (for example, `DOMQuad` and similar in FF41-)
    return INCORRECT_TO_STRING || !!exec(constructorRegExp, inspectSource(argument));
  } catch (error) {
    return true;
  }
};

isConstructorLegacy.sham = true;

// `IsConstructor` abstract operation
// https://tc39.es/ecma262/#sec-isconstructor
module.exports = !construct || fails(function () {
  var called;
  var Proxy = getBuiltIn('Proxy');
  // a construct trap avoids reading the new target's .prototype
  if (Proxy) constructTarget = new Proxy(noop, { construct: function () { return {}; } });
  return isConstructorModern(isConstructorModern.call)
    || !isConstructorModern(Object)
    || !isConstructorModern(function () { called = true; })
    || called;
}) ? isConstructorLegacy : isConstructorModern;

});

// MODULE: ./node_modules/core-js/internals/is-forced.js
var is_forced_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var fails = (fails_namespaceFn());
var isCallable = (is_callable_namespaceFn(1));

var replacement = /#|\.prototype\./;

var isForced = function (feature, detection) {
  var value = data[normalize(feature)];
  return value === POLYFILL ? true
    : value === NATIVE ? false
    : isCallable(detection) ? fails(detection)
    : !!detection;
};

var normalize = isForced.normalize = function (string) {
  return String(string).replace(replacement, '.').toLowerCase();
};

var data = isForced.data = {};
var NATIVE = isForced.NATIVE = 'N';
var POLYFILL = isForced.POLYFILL = 'P';

module.exports = isForced;

});

// EXTERNAL MODULE: ./node_modules/core-js/internals/is-null-or-undefined.js
const is_null_or_undefined_namespaceFn = () => {
	return __webpack_require__(117);
};

// MODULE: ./node_modules/core-js/internals/is-object.js
var is_object_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var isCallable = (is_callable_namespaceFn(1));

// eslint-disable-next-line unicorn/consistent-function-style -- Babel reads the typeof directive on declarations
function isObject(it) {
  '@babel/helpers - typeof';
  return typeof it == 'object' ? it !== null : isCallable(it);
}

module.exports = isObject;

});

// MODULE: ./node_modules/core-js/internals/is-possible-prototype.js
var is_possible_prototype_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var isObject = (is_object_namespaceFn());

module.exports = function (argument) {
  return isObject(argument) || argument === null;
};

});

// EXTERNAL MODULE: ./node_modules/core-js/internals/is-pure.js
const is_pure_namespaceFn = () => {
	return __webpack_require__(395);
};

// MODULE: ./node_modules/core-js/internals/is-symbol.js
var is_symbol_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var getBuiltIn = (get_built_in_namespaceFn());
var hasOwn = (has_own_property_namespaceFn());
var isObject = (is_object_namespaceFn());
var isPrototypeOf = (object_is_prototype_of_namespaceFn());
var shared = (shared_store_namespaceFn());
var NATIVE_SYMBOL = (symbol_constructor_detection_namespaceFn());
var USE_SYMBOL_AS_UID = (use_symbol_as_uid_namespaceFn());

// eslint-disable-next-line unicorn/consistent-function-style -- Babel reads the typeof directive on declarations
function isNativeSymbol(it) {
  '@babel/helpers - typeof';
  return typeof it == 'symbol';
}

module.exports = USE_SYMBOL_AS_UID ? isNativeSymbol : function (it) {
  // Standalone well-known symbol entries can expose their string keys before Symbol is installed.
  if (typeof it === 'string') {
    var wks = shared.wks;
    for (var name in wks) {
      if (hasOwn(wks, name) && wks[name] === it) return true;
    }
    return false;
  }
  if (!isObject(it)) return false;
  if (shared.symbols) {
    // Requiring internal-state here would introduce a cycle through to-property-key.
    var state = shared.state && shared.state.get(it);
    var key = shared.keys && shared.keys.state;
    if (!state && key && hasOwn(it, key)) state = it[key];
    return !!state && state.type === 'Symbol' && state.facade === it;
  }
  // An external Symbol shim can have its own objects and no core-js registry.
  var $Symbol = NATIVE_SYMBOL && getBuiltIn('Symbol');
  return !!$Symbol && isPrototypeOf($Symbol.prototype, it);
};

});

// MODULE: ./node_modules/core-js/internals/iterator-close.js
var iterator_close_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var call = (function_call_namespaceFn());
var anObject = (an_object_namespaceFn());
var getMethod = (get_method_namespaceFn(1));

module.exports = function (iterator, kind, value) {
  var innerResult, innerError;
  anObject(iterator);
  try {
    innerResult = getMethod(iterator, 'return');
    if (innerResult === undefined) {
      if (kind === 'throw') throw value;
      return value;
    }
    innerResult = call(innerResult, iterator);
  } catch (error) {
    innerError = true;
    innerResult = error;
  }
  if (kind === 'throw') throw value;
  if (innerError) throw innerResult;
  anObject(innerResult);
  return value;
};

});

// MODULE: ./node_modules/core-js/internals/iterator-result-webkit-bug.js
var iterator_result_webkit_bug_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var fails = (fails_namespaceFn());
var getOwnPropertyDescriptor = (object_get_own_property_descriptor_namespaceFn().f);
var WEBKIT_VERSION = (environment_webkit_version_namespaceFn());

// Safari 14 / iOS 14 JSC can accept primitive iterator results after warming up.
// Both Array.from and %TypedArray%.from use the affected for-of implementation.
// Exclude Blink's frozen AppleWebKit/537.36 UA, then detect the older JSC
// generation by its shared throwing caller / arguments accessor.
// Safari 15+ and Bun have separate accessors. Read descriptors without invoking them.
module.exports = WEBKIT_VERSION > 537 && !fails(function () {
  var prototype = Function.prototype;
  var caller = getOwnPropertyDescriptor(prototype, 'caller');
  var args = getOwnPropertyDescriptor(prototype, 'arguments');
  return !caller || !args || typeof caller.get != 'function' || caller.get !== args.get;
});

});

// EXTERNAL MODULE: ./node_modules/core-js/internals/iterators.js
const iterators_namespaceFn = () => {
	return __webpack_require__(269);
};

// MODULE: ./node_modules/core-js/internals/length-of-array-like.js
var length_of_array_like_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var toLength = (to_length_namespaceFn());

// `LengthOfArrayLike` abstract operation
// https://tc39.es/ecma262/#sec-lengthofarraylike
module.exports = function (obj) {
  return toLength(obj.length);
};

});

// MODULE: ./node_modules/core-js/internals/make-built-in.js
var make_built_in_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var uncurryThis = (function_uncurry_this_namespaceFn());
var fails = (fails_namespaceFn());
var isCallable = (is_callable_namespaceFn(1));
var hasOwn = (has_own_property_namespaceFn());
var DESCRIPTORS = (descriptors_namespaceFn());
var CONFIGURABLE_FUNCTION_NAME = (function_name_namespaceFn().i);
var inspectSource = (inspect_source_namespaceFn());
var InternalStateModule = (internal_state_namespaceFn());

var enforceInternalState = InternalStateModule.enforce;
var getInternalState = InternalStateModule.get;
var $String = String;
// eslint-disable-next-line es/no-object-defineproperty -- safe
var defineProperty = Object.defineProperty;
var stringSlice = uncurryThis(''.slice);
var replace = uncurryThis(''.replace);
var join = uncurryThis([].join);

var CONFIGURABLE_LENGTH = DESCRIPTORS && !fails(function () {
  return defineProperty(function () { /* empty */ }, 'length', { value: 8 }).length !== 8;
});

var TEMPLATE = String(String).split('String');

var makeBuiltIn = module.exports = function (value, name, options) {
  if (stringSlice($String(name), 0, 7) === 'Symbol(') {
    name = '[' + replace($String(name), /^Symbol\(([^)]*)\).*$/, '$1') + ']';
  }
  if (options && options.getter) name = 'get ' + name;
  if (options && options.setter) name = 'set ' + name;
  if (!hasOwn(value, 'name') || (CONFIGURABLE_FUNCTION_NAME && value.name !== name)) {
    if (DESCRIPTORS) defineProperty(value, 'name', { value: name, configurable: true });
    else value.name = name;
  }
  if (CONFIGURABLE_LENGTH && options && hasOwn(options, 'arity') && value.length !== options.arity) {
    defineProperty(value, 'length', { value: options.arity });
  }
  try {
    if (options && hasOwn(options, 'constructor') && options.constructor) {
      if (DESCRIPTORS) defineProperty(value, 'prototype', { writable: false });
    // in V8 ~ Chrome 53, prototypes of some methods, like `Array.prototype.values`, are non-writable
    } else if (value.prototype) value.prototype = undefined;
  } catch (error) { /* empty */ }
  var state = enforceInternalState(value);
  if (!hasOwn(state, 'source')) {
    state.source = join(TEMPLATE, typeof name == 'string' ? name : '');
  } return value;
};

// add fake Function#toString for correct work wrapped methods / constructors with methods like LoDash isNative
// eslint-disable-next-line no-extend-native -- required
Function.prototype.toString = makeBuiltIn(function toString() {
  return isCallable(this) && getInternalState(this).source || inspectSource(this);
}, 'toString');

});

// EXTERNAL MODULE: ./node_modules/core-js/internals/math-trunc.js
const math_trunc_namespaceFn = () => {
	return __webpack_require__(741);
};

// EXTERNAL MODULE: ./node_modules/core-js/internals/may-truncate-to-negative-zero.js
const may_truncate_to_negative_zero_namespaceFn = () => {
	return __webpack_require__(259);
};

// MODULE: ./node_modules/core-js/internals/message-channel-post.js
var message_channel_post_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var globalThis = (global_this_namespaceFn());
var getBuiltInNodeModule = (get_built_in_node_module_namespaceFn());

var $MessageChannel = globalThis.MessageChannel;
var WorkerThreads;

// Node < 15 has it only in `worker_threads`
if (!$MessageChannel) {
  WorkerThreads = getBuiltInNodeModule('worker_threads');
  if (WorkerThreads) $MessageChannel = WorkerThreads.MessageChannel;
}

// a message nobody receives is held with its channel until the ports are closed,
// so each message goes through a fresh channel, closed right after it
module.exports = $MessageChannel && function (message, transfer) {
  var channel = new $MessageChannel();
  try {
    if (transfer) channel.port1.postMessage(message, transfer);
    else channel.port1.postMessage(message);
  } finally {
    channel.port1.close();
    channel.port2.close();
  }
};

});

// MODULE: ./node_modules/core-js/internals/normalize-string-argument.js
var normalize_string_argument_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var toString = (to_string_namespaceFn());

module.exports = function (argument, $default) {
  return argument === undefined ? arguments.length < 2 ? '' : $default : toString(argument);
};

});

// MODULE: ./node_modules/core-js/internals/object-create.js
var object_create_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

/* global ActiveXObject -- old IE, WSH */
var anObject = (an_object_namespaceFn());
var definePropertiesModule = (object_define_properties_namespaceFn());
var enumBugKeys = (enum_bug_keys_namespaceFn());
var hiddenKeys = (hidden_keys_namespaceFn());
var html = (html_namespaceFn());
var documentCreateElement = (document_create_element_namespaceFn());
var sharedKey = (shared_key_namespaceFn());

var GT = '>';
var LT = '<';
var PROTOTYPE = 'prototype';
var SCRIPT = 'script';
var IE_PROTO = sharedKey('IE_PROTO');

var EmptyConstructor = function () { /* empty */ };

var scriptTag = function (content) {
  return LT + SCRIPT + GT + content + LT + '/' + SCRIPT + GT;
};

// Create object with fake `null` prototype: use ActiveX Object with cleared prototype
var NullProtoObjectViaActiveX = function (activeXDocument) {
  activeXDocument.write(scriptTag(''));
  activeXDocument.close();
  var temp = activeXDocument.parentWindow.Object;
  // eslint-disable-next-line no-useless-assignment -- avoid memory leak
  activeXDocument = null;
  return temp;
};

// Create object with fake `null` prototype: use iframe Object with cleared prototype
var NullProtoObjectViaIFrame = function () {
  // Thrash, waste and sodomy: IE GC bug
  var iframe = documentCreateElement('iframe');
  var JS = 'java' + SCRIPT + ':';
  var iframeDocument;
  iframe.style.display = 'none';
  html.appendChild(iframe);
  // https://github.com/zloirock/core-js/issues/475
  iframe.src = String(JS);
  iframeDocument = iframe.contentWindow.document;
  iframeDocument.open();
  iframeDocument.write(scriptTag('document.F=Object'));
  iframeDocument.close();
  return iframeDocument.F;
};

// Check for document.domain and active x support
// No need to use active x approach when document.domain is not set
// see https://github.com/es-shims/es5-shim/issues/150
// variation of https://github.com/es-shims/es5-shim/commit/4f738ac066346
// avoid IE GC bug
var activeXDocument;
var NullProtoObject = function () {
  try {
    activeXDocument = new ActiveXObject('htmlfile');
  } catch (error) { /* ignore */ }
  NullProtoObject = typeof document == 'undefined' || document.domain && activeXDocument
    ? NullProtoObjectViaActiveX(activeXDocument) // old IE, WSH
    : NullProtoObjectViaIFrame();
  var length = enumBugKeys.length;
  while (length--) delete NullProtoObject[PROTOTYPE][enumBugKeys[length]];
  return NullProtoObject();
};

hiddenKeys[IE_PROTO] = true;

// `Object.create` method
// https://tc39.es/ecma262/#sec-object.create
// eslint-disable-next-line es/no-object-create -- safe
module.exports = Object.create || function create(O, Properties) {
  var result;
  if (O !== null) {
    EmptyConstructor[PROTOTYPE] = anObject(O);
    result = new EmptyConstructor();
    EmptyConstructor[PROTOTYPE] = null;
    // add "__proto__" for Object.getPrototypeOf polyfill
    result[IE_PROTO] = O;
  } else result = NullProtoObject();
  return Properties === undefined ? result : definePropertiesModule.f(result, Properties);
};

});

// MODULE: ./node_modules/core-js/internals/object-define-properties.js
var object_define_properties_namespaceFn = /*#__PURE__*/__webpack_require__.cw((__unused_webpack_module, exports) => {

var DESCRIPTORS = (descriptors_namespaceFn());
var V8_PROTOTYPE_DEFINE_BUG = (v8_prototype_define_bug_namespaceFn());
var definePropertyModule = (object_define_property_namespaceFn());
var anObject = (an_object_namespaceFn());
var toIndexedObject = (to_indexed_object_namespaceFn());
var objectKeys = (object_keys_namespaceFn());

// `Object.defineProperties` method
// https://tc39.es/ecma262/#sec-object.defineproperties
// eslint-disable-next-line es/no-object-defineproperties -- safe
exports.f = DESCRIPTORS && !V8_PROTOTYPE_DEFINE_BUG ? Object.defineProperties : function defineProperties(O, Properties) {
  anObject(O);
  var props = toIndexedObject(Properties);
  var keys = objectKeys(Properties);
  var length = keys.length;
  var index = 0;
  var key;
  while (length > index) definePropertyModule.f(O, key = keys[index++], props[key]);
  return O;
};

});

// MODULE: ./node_modules/core-js/internals/object-define-property.js
var object_define_property_namespaceFn = /*#__PURE__*/__webpack_require__.cw((__unused_webpack_module, exports) => {

var DESCRIPTORS = (descriptors_namespaceFn());
var IE8_DOM_DEFINE = (ie8_dom_define_namespaceFn());
var V8_PROTOTYPE_DEFINE_BUG = (v8_prototype_define_bug_namespaceFn());
var anObject = (an_object_namespaceFn());
var toPropertyKey = (to_property_key_namespaceFn());

var $TypeError = TypeError;
// eslint-disable-next-line es/no-object-defineproperty -- safe
var $defineProperty = Object.defineProperty;
// eslint-disable-next-line es/no-object-getownpropertydescriptor -- safe
var $getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
var ENUMERABLE = 'enumerable';
var CONFIGURABLE = 'configurable';
var WRITABLE = 'writable';

// `Object.defineProperty` method
// https://tc39.es/ecma262/#sec-object.defineproperty
exports.f = DESCRIPTORS ? V8_PROTOTYPE_DEFINE_BUG ? function defineProperty(O, P, Attributes) {
  anObject(O);
  P = toPropertyKey(P);
  anObject(Attributes);
  if (typeof O === 'function' && P === 'prototype' && 'value' in Attributes && WRITABLE in Attributes && !Attributes[WRITABLE]) {
    var current = $getOwnPropertyDescriptor(O, P);
    if (current && current[WRITABLE]) {
      O[P] = Attributes.value;
      Attributes = {
        configurable: CONFIGURABLE in Attributes ? Attributes[CONFIGURABLE] : current[CONFIGURABLE],
        enumerable: ENUMERABLE in Attributes ? Attributes[ENUMERABLE] : current[ENUMERABLE],
        writable: false
      };
    }
  } return $defineProperty(O, P, Attributes);
} : $defineProperty : function defineProperty(O, P, Attributes) {
  anObject(O);
  P = toPropertyKey(P);
  anObject(Attributes);
  if (IE8_DOM_DEFINE) try {
    return $defineProperty(O, P, Attributes);
  } catch (error) { /* empty */ }
  if ('get' in Attributes || 'set' in Attributes) throw new $TypeError('Accessors not supported');
  if ('value' in Attributes) O[P] = Attributes.value;
  return O;
};

});

// MODULE: ./node_modules/core-js/internals/object-get-own-property-descriptor.js
var object_get_own_property_descriptor_namespaceFn = /*#__PURE__*/__webpack_require__.cw((__unused_webpack_module, exports) => {

var DESCRIPTORS = (descriptors_namespaceFn());
var call = (function_call_namespaceFn());
var propertyIsEnumerableModule = (object_property_is_enumerable_namespaceFn());
var createPropertyDescriptor = (create_property_descriptor_namespaceFn());
var toIndexedObject = (to_indexed_object_namespaceFn());
var toPropertyKey = (to_property_key_namespaceFn());
var hasOwn = (has_own_property_namespaceFn());
var IE8_DOM_DEFINE = (ie8_dom_define_namespaceFn());

// eslint-disable-next-line es/no-object-getownpropertydescriptor -- safe
var $getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;

// `Object.getOwnPropertyDescriptor` method
// https://tc39.es/ecma262/#sec-object.getownpropertydescriptor
exports.f = DESCRIPTORS ? $getOwnPropertyDescriptor : function getOwnPropertyDescriptor(O, P) {
  O = toIndexedObject(O);
  P = toPropertyKey(P);
  if (IE8_DOM_DEFINE) try {
    return $getOwnPropertyDescriptor(O, P);
  } catch (error) { /* empty */ }
  if (hasOwn(O, P)) return createPropertyDescriptor(!call(propertyIsEnumerableModule.f, O, P), O[P]);
};

});

// MODULE: ./node_modules/core-js/internals/object-get-own-property-names.js
var object_get_own_property_names_namespaceFn = /*#__PURE__*/__webpack_require__.cw((__unused_webpack_module, exports) => {

var fails = (fails_namespaceFn());
var getBuiltIn = (get_built_in_namespaceFn());
var toIndexedObject = (to_indexed_object_namespaceFn());
var internalObjectKeys = (object_keys_internal_namespaceFn());
var enumBugKeys = (enum_bug_keys_namespaceFn());

// eslint-disable-next-line es/no-object-getownpropertynames -- safe
var nativeGetOwnPropertyNames = Object.getOwnPropertyNames;
var ownKeys = getBuiltIn('Reflect', 'ownKeys');
var Proxy = getBuiltIn('Proxy');
var iterator = Proxy && getBuiltIn('Symbol', 'iterator');
var hiddenKeys = enumBugKeys.concat('length', 'prototype');

// Rhino throws if a proxy's ownKeys trap reports a symbol.
var PROXY_SYMBOL_BUG = ownKeys && typeof iterator == 'symbol' && !fails(function () {
  var proxy = new Proxy({}, { ownKeys: function () { return [iterator]; } });
  return !fails(function () { return nativeGetOwnPropertyNames(proxy).length; }) || ownKeys(proxy)[0] !== iterator;
});

// `Object.getOwnPropertyNames` method
// https://tc39.es/ecma262/#sec-object.getownpropertynames
exports.f = PROXY_SYMBOL_BUG ? function getOwnPropertyNames(O) {
  var keys = ownKeys(toIndexedObject(O));
  var length = 0;
  for (var i = 0; i < keys.length; i++) {
    if (typeof keys[i] == 'string') keys[length++] = keys[i];
  }
  keys.length = length;
  return keys;
} : nativeGetOwnPropertyNames || function getOwnPropertyNames(O) {
  return internalObjectKeys(O, hiddenKeys);
};

});

// EXTERNAL MODULE: ./node_modules/core-js/internals/object-get-own-property-symbols.js
const object_get_own_property_symbols_namespaceFn = () => {
	return __webpack_require__(717);
};

// MODULE: ./node_modules/core-js/internals/object-get-prototype-of.js
var object_get_prototype_of_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var hasOwn = (has_own_property_namespaceFn());
var isCallable = (is_callable_namespaceFn(1));
var toObject = (to_object_namespaceFn());
var sharedKey = (shared_key_namespaceFn());
var CORRECT_PROTOTYPE_GETTER = (correct_prototype_getter_namespaceFn());

var IE_PROTO = sharedKey('IE_PROTO');
var $Object = Object;
var ObjectPrototype = $Object.prototype;

// `Object.getPrototypeOf` method
// https://tc39.es/ecma262/#sec-object.getprototypeof
// eslint-disable-next-line es/no-object-getprototypeof -- safe
module.exports = CORRECT_PROTOTYPE_GETTER ? $Object.getPrototypeOf : function (O) {
  var object = toObject(O);
  if (hasOwn(object, IE_PROTO)) return object[IE_PROTO];
  var constructor = object.constructor;
  if (isCallable(constructor) && object instanceof constructor) {
    return constructor.prototype;
  } return object instanceof $Object ? ObjectPrototype : null;
};

});

// MODULE: ./node_modules/core-js/internals/object-is-prototype-of.js
var object_is_prototype_of_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var uncurryThis = (function_uncurry_this_namespaceFn());

module.exports = uncurryThis({}.isPrototypeOf);

});

// MODULE: ./node_modules/core-js/internals/object-keys-internal.js
var object_keys_internal_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var uncurryThis = (function_uncurry_this_namespaceFn());
var hasOwn = (has_own_property_namespaceFn());
var toIndexedObject = (to_indexed_object_namespaceFn());
var indexOf = (array_includes_namespaceFn().q);
var hiddenKeys = (hidden_keys_namespaceFn());

var push = uncurryThis([].push);

module.exports = function (object, names) {
  var O = toIndexedObject(object);
  var i = 0;
  var result = [];
  var key;
  for (key in O) !hasOwn(hiddenKeys, key) && hasOwn(O, key) && push(result, key);
  // Don't enum bug & hidden keys
  while (names.length > i) if (hasOwn(O, key = names[i++])) {
    ~indexOf(result, key) || push(result, key);
  }
  return result;
};

});

// MODULE: ./node_modules/core-js/internals/object-keys.js
var object_keys_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var DESCRIPTORS = (descriptors_namespaceFn());
var internalObjectKeys = (object_keys_internal_namespaceFn());
var enumBugKeys = (enum_bug_keys_namespaceFn());

// `Object.keys` method
// https://tc39.es/ecma262/#sec-object.keys
// Without descriptors, hidden metadata keys are enumerable, so do not reuse a pre-existing
// `Object.keys` (for example from another `core-js` copy or a third-party shim) that cannot hide ours.
// eslint-disable-next-line es/no-object-keys -- safe
module.exports = (DESCRIPTORS && Object.keys) || function keys(O) {
  return internalObjectKeys(O, enumBugKeys);
};

});

// MODULE: ./node_modules/core-js/internals/object-property-is-enumerable.js
var object_property_is_enumerable_namespaceFn = /*#__PURE__*/__webpack_require__.cw((__unused_webpack_module, exports) => {

var $propertyIsEnumerable = {}.propertyIsEnumerable;
// eslint-disable-next-line es/no-object-getownpropertydescriptor -- safe
var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;

// Nashorn ~ JDK8 bug
var NASHORN_BUG = getOwnPropertyDescriptor && !$propertyIsEnumerable.call({ 1: 2 }, 1);

// `Object.prototype.propertyIsEnumerable` method implementation
// https://tc39.es/ecma262/#sec-object.prototype.propertyisenumerable
exports.f = NASHORN_BUG ? function propertyIsEnumerable(V) {
  var descriptor = getOwnPropertyDescriptor(this, V);
  return !!descriptor && descriptor.enumerable;
} : $propertyIsEnumerable;

});

// MODULE: ./node_modules/core-js/internals/object-set-prototype-of.js
var object_set_prototype_of_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

/* eslint-disable no-proto -- safe */
var uncurryThisAccessor = (function_uncurry_this_accessor_namespaceFn());
var isObject = (is_object_namespaceFn());
var requireObjectCoercible = (require_object_coercible_namespaceFn());
var aPossiblePrototype = (a_possible_prototype_namespaceFn());

// `Object.setPrototypeOf` method
// https://tc39.es/ecma262/#sec-object.setprototypeof
// Works with __proto__ only. Old v8 can't work with null proto objects.
// eslint-disable-next-line es/no-object-setprototypeof -- safe
module.exports = Object.setPrototypeOf || ('__proto__' in {} ? function () {
  var CORRECT_SETTER = false;
  var test = {};
  var setter;
  try {
    setter = uncurryThisAccessor(Object.prototype, '__proto__', 'set');
    setter(test, []);
    CORRECT_SETTER = test instanceof Array;
  } catch (error) { /* empty */ }
  return function setPrototypeOf(O, proto) {
    requireObjectCoercible(O);
    aPossiblePrototype(proto);
    if (!isObject(O)) return O;
    if (CORRECT_SETTER) setter(O, proto);
    else O.__proto__ = proto;
    return O;
  };
}() : undefined);

});

// MODULE: ./node_modules/core-js/internals/ordinary-to-primitive.js
var ordinary_to_primitive_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var call = (function_call_namespaceFn());
var isCallable = (is_callable_namespaceFn(1));
var isObject = (is_object_namespaceFn());

var $TypeError = TypeError;

// `OrdinaryToPrimitive` abstract operation
// https://tc39.es/ecma262/#sec-ordinarytoprimitive
module.exports = function (input, pref) {
  var fn, val;
  if (pref === 'string' && isCallable(fn = input.toString) && !isObject(val = call(fn, input))) return val;
  if (isCallable(fn = input.valueOf) && !isObject(val = call(fn, input))) return val;
  if (pref !== 'string' && isCallable(fn = input.toString) && !isObject(val = call(fn, input))) return val;
  throw new $TypeError("Can't convert object to primitive value");
};

});

// MODULE: ./node_modules/core-js/internals/own-keys.js
var own_keys_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var globalThis = (global_this_namespaceFn());
var uncurryThis = (function_uncurry_this_namespaceFn());
var V8_NAMES_ORDER_BUG = (v8_names_order_bug_namespaceFn());
var getOwnPropertyNamesModule = (object_get_own_property_names_namespaceFn());
var getOwnPropertySymbolsModule = (object_get_own_property_symbols_namespaceFn(1));
var anObject = (an_object_namespaceFn());

var result = globalThis.Reflect && globalThis.Reflect.ownKeys;

if (!result) {
  var $String = String;
  var concat = uncurryThis([].concat);
  // eslint-disable-next-line es/no-object-keys -- safe
  var nativeObjectKeys = Object.keys;
  // eslint-disable-next-line es/no-object-create -- safe
  var nativeObjectCreate = Object.create;

  // True when `names` already matches `Object.keys` order (or has <= 1 non-index key) without migrating `it`.
  var hasOrderedNames = function (it, names) {
    var length = names.length;
    if (length < 2) return true;
    var key = names[length - 2];
    var number = key >>> 0;
    if ($String(number) === key && number !== 0xFFFFFFFF) return true;
    var keys = nativeObjectKeys(it);
    if (keys.length !== length) return false;
    for (var index = 0; index < length; index++) {
      if (names[index] !== keys[index]) return false;
    }
    return true;
  };

  // all object keys, includes non-enumerable and symbols
  result = function ownKeys(it) {
    anObject(it);
    var names = getOwnPropertyNamesModule.f(it);
    var getOwnPropertySymbols = getOwnPropertySymbolsModule.f;
    var symbols = getOwnPropertySymbols ? getOwnPropertySymbols(it) : null;
    if (V8_NAMES_ORDER_BUG && it !== globalThis) {
      var namesOrdered = hasOrderedNames(it, names);
      var symbolsUnordered = symbols && symbols.length > 1;
      if (!namesOrdered || symbolsUnordered) {
        // Using `it` as a prototype triggers V8 `MigrateSlowToFast`, restoring exact creation order
        // for strings, non-enumerables, and symbols up to V8's fast-property limit (~1022 properties).
        nativeObjectCreate(it);
        if (!namesOrdered) names = getOwnPropertyNamesModule.f(it);
        if (symbolsUnordered) symbols = getOwnPropertySymbols(it);
      }
    }
    return symbols && symbols.length ? concat(names, symbols) : names;
  };
}

module.exports = result;

});

// MODULE: ./node_modules/core-js/internals/proxy-accessor.js
var proxy_accessor_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var defineProperty = (object_define_property_namespaceFn().f);

module.exports = function (Target, Source, key) {
  key in Target || defineProperty(Target, key, {
    configurable: true,
    get: function () { return Source[key]; },
    set: function (it) { Source[key] = it; }
  });
};

});

// MODULE: ./node_modules/core-js/internals/regexp-exec-abstract.js
var regexp_exec_abstract_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var call = (function_call_namespaceFn());
var uncurryThis = (function_uncurry_this_namespaceFn());
var anObject = (an_object_namespaceFn());
var isCallable = (is_callable_namespaceFn(1));
var hasOwn = (has_own_property_namespaceFn());
var classof = (classof_raw_namespaceFn());
var getOwnPropertyDescriptor = (object_get_own_property_descriptor_namespaceFn().f);
var getInternalState = (internal_state_namespaceFn().get);
var regexpExec = (regexp_exec_namespaceFn());

var $TypeError = TypeError;
var RegExpPrototype = RegExp.prototype;
var IS_PATCHED = !!getInternalState(regexpExec).patchedRegExpExec;
var indexOf = uncurryThis(''.indexOf);

var isSharedLegacyExec = function (exec, state) {
  if (!IS_PATCHED || !isCallable(exec)) return false;
  state = state || getInternalState(exec);
  return !state.patchedRegExpExec &&
    typeof state.source == 'string' &&
    indexOf(state.source, 'function exec(') !== -1 &&
    (getOwnPropertyDescriptor(RegExpPrototype, 'exec') || {}).value === exec;
};

// `RegExpExec` abstract operation
// https://tc39.es/ecma262/#sec-regexpexec
// when `stopOnGlobalNull` is truthy, returns `false` if our built-in `exec` exhausted a non-sticky search
var regExpExec = module.exports = function (R, S, stopOnGlobalNull) {
  var exec = R.exec;
  if (!isCallable(exec)) {
    if (classof(R) !== 'RegExp') throw new $TypeError('RegExp#exec called on incompatible receiver');
    exec = regexpExec;
  } else if (exec !== regexpExec && isSharedLegacyExec(exec) && !hasOwn(R, 'exec')) {
    // if an older core-js copy (>= 3.7.0, or without WeakMap) replaced `RegExp.prototype.exec`, run ours instead
    exec = regexpExec;
  }
  var internal = stopOnGlobalNull && getInternalState(exec).patchedRegExpExec;
  if (isCallable(internal)) return internal(R, S);
  var result = call(exec, R, S);
  if (result !== null) anObject(result);
  return result;
};

regExpExec.isSharedLegacyExec = isSharedLegacyExec;

});

// MODULE: ./node_modules/core-js/internals/regexp-exec.js
var regexp_exec_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

/* eslint-disable regexp/no-empty-capturing-group, regexp/no-empty-group, regexp/no-lazy-ends -- testing */
/* eslint-disable regexp/no-useless-quantifier -- testing */
var globalThis = (global_this_namespaceFn());
var call = (function_call_namespaceFn());
var uncurryThis = (function_uncurry_this_namespaceFn());
var classof = (classof_raw_namespaceFn());
var fails = (fails_namespaceFn());
var toLength = (to_length_namespaceFn());
var toString = (to_string_namespaceFn());
var regexpFlags = (regexp_flags_namespaceFn());
var getRegExpSource = (regexp_get_source_namespaceFn());
var stickyHelpers = (regexp_sticky_helpers_namespaceFn());
var shared = (shared_namespaceFn());
var create = (object_create_namespaceFn());
var createProperty = (create_property_namespaceFn());
var getOwnPropertyDescriptorModule = (object_get_own_property_descriptor_namespaceFn());
var InternalStateModule = (internal_state_namespaceFn());
var UNSUPPORTED_DOT_ALL = (regexp_unsupported_dot_all_namespaceFn());
var UNSUPPORTED_NCG = (regexp_unsupported_ncg_namespaceFn());

var enforceInternalState = InternalStateModule.enforce;
var getInternalState = InternalStateModule.get;
var nativeReplace = shared('native-string-replace', String.prototype.replace);
var nativeExec = RegExp.prototype.exec;
var patchedExec = nativeExec;
var charAt = uncurryThis(''.charAt);
var indexOf = uncurryThis(''.indexOf);
var replace = uncurryThis(''.replace);
var stringSlice = uncurryThis(''.slice);

var UPDATES_LAST_INDEX_WRONG = (function () {
  var re1 = /a/;
  var re2 = /b*/g;
  call(nativeExec, re1, 'a');
  call(nativeExec, re2, 'a');
  return re1.lastIndex !== 0 || re2.lastIndex !== 0;
})();

var UNSUPPORTED_Y = stickyHelpers.BROKEN_CARET;

// nonparticipating capturing group, copied from es5-shim's String#split patch.
var NPCG_INCLUDED = /()??/.exec('')[1] !== undefined;

var PATCH = UPDATES_LAST_INDEX_WRONG || NPCG_INCLUDED || UNSUPPORTED_Y || UNSUPPORTED_DOT_ALL || UNSUPPORTED_NCG;

var setGroups = function (re, groups) {
  var object = re.groups = create(null);
  for (var i = 0; i < groups.length; i++) {
    var group = groups[i];
    var name = group[0];
    // Assignment to `__proto__` loses the capture in Safari <= 5.1, Chrome < 28 and NodeJS 0.10.
    // Chrome 25-27 also forbids redefining `__proto__`, so the capture is still lost there.
    if (name !== '__proto__' || !getOwnPropertyDescriptorModule.f(object, name)) {
      createProperty(object, name, re[group[1]]);
    }
  }
};

var nativeExecState = getInternalState(nativeExec);

// reuse an already-installed compatible core-js wrapper; upgrade an older core-js wrapper even if feature probes pass
if ((PATCH || nativeExecState.source) && !nativeExecState.patchedRegExpExec) {
  // V8 4.9-5.6 and Rhino 1.7.15-1.8.1 can skip ahead with `$`, Safari 10-11.0 with alternatives of different lengths.
  var BROKEN_STICKY_POSITION = !UNSUPPORTED_Y && fails(function () {
    var $RegExp = globalThis.RegExp;
    return call(nativeExec, $RegExp('$', 'y'), 'ab') !== null ||
      call(nativeExec, $RegExp('a|bc', 'y'), 'xa') !== null;
  });

  // Keep the original RegExp receiver check across copies of core-js.
  shared('native-regexp-exec', nativeExec);
  // returns `false` (instead of `null`) when an unanchored search exhausted the remainder of the string
  var execInternal = function (re, string) {
    var state = getInternalState(re);
    var str = toString(string);
    var raw = state.raw;
    var result, reCopy, lastIndex, source, prev;

    if (raw) {
      raw.lastIndex = re.lastIndex;
      result = execInternal(raw, str);
      // only a global or sticky regexp writes `lastIndex`, so a frozen one without these flags keeps working
      // the state covers UC Browser, where a working native `y` flag is not observable via `.sticky`
      if (raw.global || raw.sticky || state.sticky) re.lastIndex = raw.lastIndex;

      if (result && state.groups) setGroups(result, state.groups);

      return result;
    }

    var sticky = UNSUPPORTED_Y && re.sticky;
    var flags = call(regexpFlags, re);
    var strCopy = str;

    if (sticky || NPCG_INCLUDED) source = getRegExpSource(re);
    if (sticky) {
      if (re.lastIndex > str.length) {
        re.lastIndex = 0;
        return null;
      }
      flags = replace(flags, 'y', '');
      if (indexOf(flags, 'g') === -1) {
        flags += 'g';
      }

      strCopy = stringSlice(str, re.lastIndex);
      // the previous character keeps the left context of the position for `^`, `\b` and `\B`
      if (re.lastIndex > 0) {
        prev = charAt(str, re.lastIndex - 1);
        source = '[\\s\\S](?:' + source + ')';
        // replace a leading surrogate so it does not pair with a trailing one at `lastIndex` under the `u` flag
        strCopy = (prev >= '\uD800' && prev <= '\uDBFF' ? ' ' : prev) + strCopy;
      }
      // ^(? + rx + ) is needed, in combination with some str slicing, to
      // simulate the 'y' flag.
      reCopy = new RegExp('^(?:' + source + ')', flags);
    }

    if (NPCG_INCLUDED) {
      reCopy = new RegExp('^' + source + '$(?!\\s)', flags);
    }
    var checkPosition = BROKEN_STICKY_POSITION && indexOf(flags, 'y') !== -1;
    if (checkPosition) {
      // Convert an object only once, before the native exec reads lastIndex.
      var rawLastIndex = re.lastIndex;
      lastIndex = toLength(rawLastIndex);
      if (lastIndex !== rawLastIndex && classof(re) === 'RegExp') re.lastIndex = lastIndex;
    } else if (UPDATES_LAST_INDEX_WRONG) lastIndex = re.lastIndex;

    var match = call(nativeExec, sticky ? reCopy : re, strCopy);

    // Under `u`, a match can start before lastIndex if it points into a surrogate pair.
    if (checkPosition && match && match.index > lastIndex) {
      re.lastIndex = 0;
      return null;
    }
    if (sticky) {
      // with the `m` flag, the leading `^` matches also at the start of later lines
      if (match && match.index > 0) match = null;
      if (match) {
        match.input = str;
        match[0] = stringSlice(match[0], prev ? 1 : 0);
        match.index = re.lastIndex;
        re.lastIndex += match[0].length;
      } else re.lastIndex = 0;
    } else if (UPDATES_LAST_INDEX_WRONG && match) {
      re.lastIndex = re.global ? match.index + match[0].length : lastIndex;
    }
    if (NPCG_INCLUDED && match && match.length > 1) {
      // Fix browsers whose `exec` methods don't consistently return `undefined`
      // for NPCG, like IE8. NOTE: This doesn't work for /(.?)?/
      call(nativeReplace, match[0], reCopy, function () {
        for (var i = 1; i < arguments.length - 2; i++) {
          if (arguments[i] === undefined) match[i] = undefined;
        }
      });
    }

    if (match && state.groups) setGroups(match, state.groups);

    return match || (UNSUPPORTED_Y && !sticky ? false : null);
  };
  patchedExec = function exec(string) {
    return execInternal(this, string) || null;
  };
  var execState = enforceInternalState(patchedExec);
  execState.patchedRegExpExec = execInternal;
  execState.skipsLastIndex = BROKEN_STICKY_POSITION;
}

module.exports = patchedExec;

});

// MODULE: ./node_modules/core-js/internals/regexp-flags-detection.js
var regexp_flags_detection_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var globalThis = (global_this_namespaceFn());
var fails = (fails_namespaceFn());

// babel-minify and Closure Compiler transpiles RegExp('.', 'd') -> /./d and it causes SyntaxError
var RegExp = globalThis.RegExp;

var FLAGS_GETTER_IS_CORRECT = !fails(function () {
  var INDICES_SUPPORT = true;
  try {
    RegExp('.', 'd');
  } catch (error) {
    INDICES_SUPPORT = false;
  }

  var O = {};
  // modern V8 bug
  var calls = '';
  var expected = INDICES_SUPPORT ? 'dgimsy' : 'gimsy';

  var addGetter = function (key, chr) {
    // eslint-disable-next-line es/no-object-defineproperty -- safe
    Object.defineProperty(O, key, { get: function () {
      calls += chr;
      return true;
    } });
  };

  var pairs = {
    dotAll: 's',
    global: 'g',
    ignoreCase: 'i',
    multiline: 'm',
    sticky: 'y'
  };

  if (INDICES_SUPPORT) pairs.hasIndices = 'd';

  for (var key in pairs) addGetter(key, pairs[key]);

  // eslint-disable-next-line es/no-object-getownpropertydescriptor -- safe
  var result = Object.getOwnPropertyDescriptor(RegExp.prototype, 'flags').get.call(O);

  return result !== expected || calls !== expected;
});

module.exports = { correct: FLAGS_GETTER_IS_CORRECT };

});

// MODULE: ./node_modules/core-js/internals/regexp-flags.js
var regexp_flags_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var anObject = (an_object_namespaceFn());

// `RegExp.prototype.flags` getter implementation
// https://tc39.es/ecma262/#sec-get-regexp.prototype.flags
module.exports = function () {
  var that = anObject(this);
  var result = '';
  if (that.hasIndices) result += 'd';
  if (that.global) result += 'g';
  if (that.ignoreCase) result += 'i';
  if (that.multiline) result += 'm';
  if (that.dotAll) result += 's';
  if (that.unicode) result += 'u';
  if (that.unicodeSets) result += 'v';
  if (that.sticky) result += 'y';
  return result;
};

});

// MODULE: ./node_modules/core-js/internals/regexp-get-flags.js
var regexp_get_flags_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var call = (function_call_namespaceFn());
var hasOwn = (has_own_property_namespaceFn());
var isPrototypeOf = (object_is_prototype_of_namespaceFn());
var regExpFlagsDetection = (regexp_flags_detection_namespaceFn());
var regExpFlagsGetterImplementation = (regexp_flags_namespaceFn());

var RegExpPrototype = RegExp.prototype;

module.exports = regExpFlagsDetection.correct ? function (it) {
  return it.flags;
} : function (it) {
  return (!regExpFlagsDetection.correct && isPrototypeOf(RegExpPrototype, it) && !hasOwn(it, 'flags'))
    ? call(regExpFlagsGetterImplementation, it)
    : it.flags;
};

});

// MODULE: ./node_modules/core-js/internals/regexp-get-source.js
var regexp_get_source_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var getInternalState = (internal_state_namespaceFn().get);
var nativeSource = (regexp_native_source_namespaceFn());

var RegExpPrototype = RegExp.prototype;

// The native matcher only knows the translated pattern when named groups are emulated.
module.exports = function (it) {
  var rawSource = getInternalState(it).rawSource;
  if (rawSource) return rawSource;
  if (nativeSource && it !== RegExpPrototype) try {
    return nativeSource(it);
  } catch (error) { /* RegExp-like object */ }
  return it.source;
};

});

// MODULE: ./node_modules/core-js/internals/regexp-has-matcher.js
var regexp_has_matcher_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var call = (function_call_namespaceFn());
var isObject = (is_object_namespaceFn());
var getNativeSource = (regexp_native_source_namespaceFn());
var shared = (shared_namespaceFn());

var RegExpPrototype = RegExp.prototype;

var legacyMatcher = function (method) {
  var STOP = { toString: function () { throw STOP; } };
  var check = function (it) {
    try {
      call(method, it, STOP);
    } catch (error) {
      if (error === STOP) return true;
    }
  };
  var re = /./g;
  re.lastIndex = 1;
  // Old V8 compile converts the input on a non-RegExp. PhantomJS and Safari < 10 exec resets lastIndex on error.
  if (method && !check({}) && check(re) && re.lastIndex === 1) return check;
};

var check = getNativeSource || legacyMatcher(shared('native-regexp-exec', RegExpPrototype.exec))
  // eslint-disable-next-line es/no-regexp-prototype-compile -- fallback for legacy exec
  || legacyMatcher(RegExpPrototype.compile);

module.exports = check && function (it) {
  if (isObject(it) && it !== RegExpPrototype) try {
    return check(it) !== undefined;
  } catch (error) { /* incompatible receiver */ }
  return false;
};

});

// MODULE: ./node_modules/core-js/internals/regexp-native-source.js
var regexp_native_source_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var DESCRIPTORS = (descriptors_namespaceFn());
var defineProperty = (object_define_property_namespaceFn().f);
var fails = (fails_namespaceFn());
var uncurryThis = (function_uncurry_this_namespaceFn());
var uncurryThisAccessor = (function_uncurry_this_accessor_namespaceFn());

var RegExpPrototype = RegExp.prototype;
var getSource = uncurryThisAccessor(RegExpPrototype, 'source', 'get');
var toSource;

// Rhino accepts an own getter, and its native toSource still reads the current matcher after compile.
if (!getSource && DESCRIPTORS && !fails(function () {
  var re = /a/;
  defineProperty(re, 'source', { configurable: true, get: function () { return 'b'; } });
  // eslint-disable-next-line es/no-nonstandard-regexp-prototype-properties -- Rhino's native matcher
  toSource = uncurryThis(RegExpPrototype.toSource);
  return re.source !== 'b' || toSource(re) !== '/a/';
})) {
  var slice = uncurryThis(''.slice);
  var lastIndexOf = uncurryThis(''.lastIndexOf);
  getSource = function (re) {
    var literal = toSource(re);
    return slice(literal, 1, lastIndexOf(literal, '/'));
  };
}

module.exports = getSource;

});

// MODULE: ./node_modules/core-js/internals/regexp-sticky-helpers.js
var regexp_sticky_helpers_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var fails = (fails_namespaceFn());
var globalThis = (global_this_namespaceFn());

// babel-minify and Closure Compiler transpiles RegExp('a', 'y') -> /a/y and it causes SyntaxError
var $RegExp = globalThis.RegExp;

var UNSUPPORTED_Y = fails(function () {
  var re = $RegExp('a', 'y');
  re.lastIndex = 2;
  return re.exec('abcd') !== null;
});

// UC Browser bug
// https://github.com/zloirock/core-js/issues/1008
var MISSED_STICKY = UNSUPPORTED_Y || fails(function () {
  return !$RegExp('a', 'y').sticky;
});

var BROKEN_CARET = UNSUPPORTED_Y || fails(function () {
  // https://bugzilla.mozilla.org/show_bug.cgi?id=773687
  var re = $RegExp('^r', 'gy');
  re.lastIndex = 2;
  if (re.exec('str') !== null) return true;
  // older core-js sticky emulation matched empty patterns past the end of the string
  re = $RegExp('(?:)', 'gy');
  re.lastIndex = 2;
  return re.exec('a') !== null;
});

module.exports = {
  BROKEN_CARET: BROKEN_CARET,
  MISSED_STICKY: MISSED_STICKY,
  UNSUPPORTED_Y: UNSUPPORTED_Y
};

});

// MODULE: ./node_modules/core-js/internals/regexp-unsupported-dot-all.js
var regexp_unsupported_dot_all_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var fails = (fails_namespaceFn());
var globalThis = (global_this_namespaceFn());

// babel-minify and Closure Compiler transpiles RegExp('.', 's') -> /./s and it causes SyntaxError
var $RegExp = globalThis.RegExp;

module.exports = fails(function () {
  var re = $RegExp('.', 's');
  return !(re.dotAll && re.test('\n') && re.flags === 's');
});

});

// MODULE: ./node_modules/core-js/internals/regexp-unsupported-ncg.js
var regexp_unsupported_ncg_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var fails = (fails_namespaceFn());
var globalThis = (global_this_namespaceFn());

// babel-minify and Closure Compiler transpiles RegExp('(?<a>b)', 'g') -> /(?<a>b)/g and it causes SyntaxError
var $RegExp = globalThis.RegExp;

module.exports = fails(function () {
  var re = $RegExp('(?<a>b)', 'g');
  return re.exec('b').groups.a !== 'b' ||
    'b'.replace(re, '$<a>c') !== 'bc';
});

});

// MODULE: ./node_modules/core-js/internals/require-object-coercible.js
var require_object_coercible_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var isNullOrUndefined = (is_null_or_undefined_namespaceFn(1));

var $TypeError = TypeError;

// `RequireObjectCoercible` abstract operation
// https://tc39.es/ecma262/#sec-requireobjectcoercible
module.exports = function (it) {
  // Rhino 1.7.13 throws a Java exception when coercing an undefined receiver to a string
  if (isNullOrUndefined(it)) throw new $TypeError("Can't call method on " + (it === null ? 'null' : 'undefined'));
  return it;
};

});

// MODULE: ./node_modules/core-js/internals/set-to-string-tag.js
var set_to_string_tag_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var defineProperty = (object_define_property_namespaceFn().f);
var hasOwn = (has_own_property_namespaceFn());
var wellKnownSymbol = (well_known_symbol_namespaceFn());

var TO_STRING_TAG = wellKnownSymbol('toStringTag');

module.exports = function (target, TAG, STATIC) {
  if (target && !STATIC) target = target.prototype;
  if (target && !hasOwn(target, TO_STRING_TAG)) {
    defineProperty(target, TO_STRING_TAG, { configurable: true, value: TAG });
  }
};

});

// MODULE: ./node_modules/core-js/internals/shared-key.js
var shared_key_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var shared = (shared_namespaceFn());
var uid = (uid_namespaceFn());

var keys = shared('keys');

module.exports = function (key) {
  return keys[key] || (keys[key] = uid(key));
};

});

// MODULE: ./node_modules/core-js/internals/shared-store.js
var shared_store_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var IS_PURE = (is_pure_namespaceFn(1));
var globalThis = (global_this_namespaceFn());
var defineGlobalProperty = (define_global_property_namespaceFn());

var SHARED = '__core-js_shared__';
var store = module.exports = globalThis[SHARED] || defineGlobalProperty(SHARED, {});

(store.versions || (store.versions = [])).push({
  version: '3.52.0',
  mode: IS_PURE ? 'pure' : 'global',
  // eslint-disable-next-line no-restricted-syntax -- the copyright stays readable in the sources
  copyright: '© 2013–2025 Denis Pushkarev (zloirock.ru), 2025–2026 CoreJS Company (core-js.io). All rights reserved.',
  license: 'https://github.com/zloirock/core-js/blob/v3.52.0/LICENSE',
  source: 'https://github.com/zloirock/core-js'
});

});

// MODULE: ./node_modules/core-js/internals/shared.js
var shared_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var store = (shared_store_namespaceFn());
// eslint-disable-next-line es/no-object-create -- safe
var create = Object.create || Object;

module.exports = function (key, value) {
  return store[key] || (store[key] = value || create(null));
};

});

// MODULE: ./node_modules/core-js/internals/string-multibyte.js
var string_multibyte_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var uncurryThis = (function_uncurry_this_namespaceFn());
var toIntegerOrInfinity = (to_integer_or_infinity_namespaceFn());
var toString = (to_string_namespaceFn());
var requireObjectCoercible = (require_object_coercible_namespaceFn());

var charAt = uncurryThis(''.charAt);
var charCodeAt = uncurryThis(''.charCodeAt);
var stringSlice = uncurryThis(''.slice);

var createMethod = function (CONVERT_TO_STRING) {
  return function ($this, pos) {
    var S = toString(requireObjectCoercible($this));
    var position = toIntegerOrInfinity(pos);
    var size = S.length;
    var first, second;
    if (position < 0 || position >= size) return CONVERT_TO_STRING ? '' : undefined;
    first = charCodeAt(S, position);
    return first < 0xD800 || first > 0xDBFF || position + 1 === size
      || (second = charCodeAt(S, position + 1)) < 0xDC00 || second > 0xDFFF
        ? CONVERT_TO_STRING
          ? charAt(S, position)
          : first
        : CONVERT_TO_STRING
          ? stringSlice(S, position, position + 2)
          : (first - 0xD800 << 10) + (second - 0xDC00) + 0x10000;
  };
};

module.exports = {
  // `String.prototype.codePointAt` method
  // https://tc39.es/ecma262/#sec-string.prototype.codepointat
  codeAt: createMethod(false),
  // `String.prototype.at` method
  // https://github.com/mathiasbynens/String.prototype.at
  o: createMethod(true)
};

});

// MODULE: ./node_modules/core-js/internals/string-trim-forced.js
var string_trim_forced_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var PROPER_FUNCTION_NAME = (function_name_namespaceFn().z);
var fails = (fails_namespaceFn());
var whitespaces = (whitespaces_namespaceFn());

var non = '\u200B\u0085\u180E';

// check that a method works with the correct list
// of whitespaces and has a correct name
module.exports = function (METHOD_NAME) {
  return fails(function () {
    return !!whitespaces[METHOD_NAME]()
      || non[METHOD_NAME]() !== non
      // Safari 12.0 `trimStart` removes U+180E, but `non` does not start with it
      || !'\u180E'[METHOD_NAME]()
      || (PROPER_FUNCTION_NAME && whitespaces[METHOD_NAME].name !== METHOD_NAME);
  });
};

});

// MODULE: ./node_modules/core-js/internals/string-trim.js
var string_trim_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var uncurryThis = (function_uncurry_this_namespaceFn());
var requireObjectCoercible = (require_object_coercible_namespaceFn());
var toString = (to_string_namespaceFn());
var whitespaces = (whitespaces_namespaceFn());

var charAt = uncurryThis(''.charAt);
var indexOf = uncurryThis(''.indexOf);
var stringSlice = uncurryThis(''.slice);

// `String.prototype.{ trim, trimStart, trimEnd, trimLeft, trimRight }` methods implementation
var createMethod = function (TYPE) {
  return function ($this) {
    var string = toString(requireObjectCoercible($this));
    var start = 0;
    var end = string.length;
    // without regular expressions since they change legacy static properties like `RegExp.$1`
    if (TYPE & 1) while (start < end && indexOf(whitespaces, charAt(string, start)) !== -1) start++;
    if (TYPE & 2) while (start < end && indexOf(whitespaces, charAt(string, end - 1)) !== -1) end--;
    return stringSlice(string, start, end);
  };
};

module.exports = {
  // `String.prototype.{ trimLeft, trimStart }` methods
  // https://tc39.es/ecma262/#sec-string.prototype.trimstart
  start: createMethod(1),
  // `String.prototype.{ trimRight, trimEnd }` methods
  // https://tc39.es/ecma262/#sec-string.prototype.trimend
  end: createMethod(2),
  // `String.prototype.trim` method
  // https://tc39.es/ecma262/#sec-string.prototype.trim
  B: createMethod(3)
};

});

// MODULE: ./node_modules/core-js/internals/symbol-constructor-detection.js
var symbol_constructor_detection_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

/* eslint-disable es/no-symbol -- required for testing */
var V8_VERSION = (environment_v8_version_namespaceFn());
var fails = (fails_namespaceFn());
var globalThis = (global_this_namespaceFn());

var $String = globalThis.String;

// eslint-disable-next-line es/no-object-getownpropertysymbols -- required for testing
module.exports = !!Object.getOwnPropertySymbols && !fails(function () {
  var symbol = Symbol('symbol detection');
  // Chrome 38 Symbol has incorrect toString conversion
  // `get-own-property-symbols` polyfill symbols converted to object are not Symbol instances
  // nb: Do not call `String` directly to avoid this being optimized out to `symbol+''` which will,
  // of course, fail.
  return !$String(symbol) || !(Object(symbol) instanceof Symbol) ||
    // Chrome 38-40 symbols are not inherited from DOM collections prototypes to instances
    !Symbol.sham && V8_VERSION && V8_VERSION < 41;
});

});

// MODULE: ./node_modules/core-js/internals/to-absolute-index.js
var to_absolute_index_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var toIntegerOrInfinity = (to_integer_or_infinity_namespaceFn());

var max = Math.max;
var min = Math.min;

// Helper for a popular repeating case of the spec:
// Let integer be ? ToInteger(index).
// If integer < 0, let result be max((length + integer), 0); else let result be min(integer, length).
module.exports = function (index, length) {
  var integer = toIntegerOrInfinity(index);
  return integer < 0 ? max(integer + length, 0) : min(integer, length);
};

});

// MODULE: ./node_modules/core-js/internals/to-indexed-object.js
var to_indexed_object_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var toObject = (to_object_namespaceFn());
var IndexedObject = (indexed_object_namespaceFn());
var requireObjectCoercible = (require_object_coercible_namespaceFn());

// Reuse ToObject unless string indices need the legacy fallback.
// IndexedObject itself must still accept nullish sources in Object.assign.
module.exports = IndexedObject === Object ? toObject : function (it) {
  return IndexedObject(requireObjectCoercible(it));
};

});

// MODULE: ./node_modules/core-js/internals/to-integer-or-infinity.js
var to_integer_or_infinity_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var trunc = (math_trunc_namespaceFn(1));

// `ToIntegerOrInfinity` abstract operation
// https://tc39.es/ecma262/#sec-tointegerorinfinity
module.exports = function (argument) {
  var number = +argument;
  // eslint-disable-next-line no-self-compare -- NaN check
  return number !== number || number === 0 ? 0 : trunc(number);
};

});

// MODULE: ./node_modules/core-js/internals/to-length.js
var to_length_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var toIntegerOrInfinity = (to_integer_or_infinity_namespaceFn());

var min = Math.min;

// `ToLength` abstract operation
// https://tc39.es/ecma262/#sec-tolength
module.exports = function (argument) {
  var len = toIntegerOrInfinity(argument);
  return len > 0 ? min(len, 0x1FFFFFFFFFFFFF) : 0; // 2 ** 53 - 1 == 9007199254740991
};

});

// MODULE: ./node_modules/core-js/internals/to-object.js
var to_object_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var isObject = (is_object_namespaceFn());
var requireObjectCoercible = (require_object_coercible_namespaceFn());

var $Object = Object;

// `ToObject` abstract operation
// https://tc39.es/ecma262/#sec-toobject
module.exports = function (argument) {
  // Rhino can report `typeof this === 'object'` even when `this === undefined`.
  requireObjectCoercible(argument);
  // In Rhino < 1.9, `Object(x)` replaces a null prototype with `Object.prototype`.
  return isObject(argument) ? argument : $Object(argument);
};

});

// MODULE: ./node_modules/core-js/internals/to-primitive.js
var to_primitive_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var call = (function_call_namespaceFn());
var isObject = (is_object_namespaceFn());
var isSymbol = (is_symbol_namespaceFn());
var getMethod = (get_method_namespaceFn(1));
var ordinaryToPrimitive = (ordinary_to_primitive_namespaceFn());
var wellKnownSymbol = (well_known_symbol_namespaceFn());

var $TypeError = TypeError;
var TO_PRIMITIVE = wellKnownSymbol('toPrimitive');

// `ToPrimitive` abstract operation
// https://tc39.es/ecma262/#sec-toprimitive
module.exports = function (input, pref) {
  if (!isObject(input) || isSymbol(input)) return input;
  var exoticToPrim = getMethod(input, TO_PRIMITIVE);
  var result;
  if (exoticToPrim !== undefined) {
    if (pref === undefined) pref = 'default';
    result = call(exoticToPrim, input, pref);
    if (!isObject(result) || isSymbol(result)) return result;
    throw new $TypeError("Can't convert object to primitive value");
  }
  if (pref === undefined) pref = 'number';
  return ordinaryToPrimitive(input, pref);
};

});

// MODULE: ./node_modules/core-js/internals/to-property-key.js
var to_property_key_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var toPrimitive = (to_primitive_namespaceFn());
var isSymbol = (is_symbol_namespaceFn());

var $String = String;

// `ToPropertyKey` abstract operation
// https://tc39.es/ecma262/#sec-topropertykey
module.exports = function (argument) {
  var key = toPrimitive(argument, 'string');
  // Rhino 1.7.14 - 1.9.2 can treat a concatenated array index as a named property in Object.defineProperty.
  // https://github.com/mozilla/rhino/issues/2600
  return isSymbol(key) ? key : $String(key);
};

});

// MODULE: ./node_modules/core-js/internals/to-string-tag-support.js
var to_string_tag_support_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var wellKnownSymbol = (well_known_symbol_namespaceFn());

var TO_STRING_TAG = wellKnownSymbol('toStringTag');
var test = {};
// eslint-disable-next-line unicorn/no-immediate-mutation -- ES3 syntax limitation
test[TO_STRING_TAG] = 'z';

module.exports = String(test) === '[object z]';

});

// MODULE: ./node_modules/core-js/internals/to-string.js
var to_string_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var fails = (fails_namespaceFn());
var isObject = (is_object_namespaceFn());
var isSymbol = (is_symbol_namespaceFn());
var toPrimitive = (to_primitive_namespaceFn());
var USE_SYMBOL_AS_UID = (use_symbol_as_uid_namespaceFn());

var $Object = Object;
var $String = String;
var $TypeError = TypeError;

// ChakraCore converts `Object(Symbol())` via `String()` without calling `ToPrimitive`
var BROKEN_BOXED_SYMBOL = USE_SYMBOL_AS_UID && !fails(function () {
  // eslint-disable-next-line es/no-symbol -- guarded by USE_SYMBOL_AS_UID
  $String($Object(Symbol('toString detection')));
});

module.exports = function (argument) {
  if (typeof argument == 'string') return argument;
  if (BROKEN_BOXED_SYMBOL && isObject(argument)) argument = toPrimitive(argument, 'string');
  if (isSymbol(argument)) throw new $TypeError('Cannot convert a Symbol value to a string');
  return $String(argument);
};

});

// EXTERNAL MODULE: ./node_modules/core-js/internals/try-to-string.js
const try_to_string_namespaceFn = () => {
	return __webpack_require__(823);
};

// MODULE: ./node_modules/core-js/internals/uid.js
var uid_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var uncurryThis = (function_uncurry_this_namespaceFn());

var id = 0;
var postfix = Math.random();
var toString = uncurryThis(1.1.toString);

module.exports = function (key) {
  return 'Symbol(' + (key === undefined ? '' : key) + ')_' + toString(++id + postfix, 36);
};

});

// MODULE: ./node_modules/core-js/internals/use-symbol-as-uid.js
var use_symbol_as_uid_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

/* eslint-disable es/no-symbol -- required for testing */
var NATIVE_SYMBOL = (symbol_constructor_detection_namespaceFn());

// eslint-disable-next-line unicorn/consistent-function-style -- Babel reads the typeof directive on declarations
function canUseSymbol() {
  '@babel/helpers - typeof';
  return !Symbol.sham && typeof Symbol.iterator == 'symbol';
}

module.exports = NATIVE_SYMBOL && canUseSymbol();

});

// MODULE: ./node_modules/core-js/internals/v8-names-order-bug.js
var v8_names_order_bug_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var DESCRIPTORS = (descriptors_namespaceFn());
var fails = (fails_namespaceFn());

// `Object.getOwnPropertyNames` in V8 < 4.9 (Chrome < 49, Node < 6) returns dictionary keys in hash table order.
module.exports = DESCRIPTORS && fails(function () {
  var object = { _: 0 };
  var keys = 'qwertyuiopasdfghjklz';
  var index = 0;
  while (index < keys.length) object[keys.charAt(index)] = index++;
  delete object._;
  // eslint-disable-next-line es/no-object-getownpropertynames -- required for testing
  return Object.getOwnPropertyNames(object).join('') !== keys;
});

});

// MODULE: ./node_modules/core-js/internals/v8-prototype-define-bug.js
var v8_prototype_define_bug_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var DESCRIPTORS = (descriptors_namespaceFn());
var fails = (fails_namespaceFn());

// V8 ~ Chrome 36-
// https://issues.chromium.org/issues/41480541
module.exports = DESCRIPTORS && fails(function () {
  // eslint-disable-next-line es/no-object-defineproperty -- required for testing
  return Object.defineProperty(function () { /* empty */ }, 'prototype', {
    value: 42,
    writable: false
  }).prototype !== 42;
});

});

// MODULE: ./node_modules/core-js/internals/weak-map-basic-detection.js
var weak_map_basic_detection_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var globalThis = (global_this_namespaceFn());
var isCallable = (is_callable_namespaceFn(1));

var WeakMap = globalThis.WeakMap;

module.exports = isCallable(WeakMap) && /native code/.test(String(WeakMap));

});

// MODULE: ./node_modules/core-js/internals/well-known-symbol.js
var well_known_symbol_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var globalThis = (global_this_namespaceFn());
var shared = (shared_namespaceFn());
var hasOwn = (has_own_property_namespaceFn());
var uid = (uid_namespaceFn());
var NATIVE_SYMBOL = (symbol_constructor_detection_namespaceFn());
var USE_SYMBOL_AS_UID = (use_symbol_as_uid_namespaceFn());

var Symbol = globalThis.Symbol;
var WellKnownSymbolsStore = shared('wks');
var createWellKnownSymbol = USE_SYMBOL_AS_UID ? Symbol['for'] || Symbol : Symbol && Symbol.withoutSetter || uid;

module.exports = function (name) {
  if (!hasOwn(WellKnownSymbolsStore, name)) {
    WellKnownSymbolsStore[name] = NATIVE_SYMBOL && hasOwn(Symbol, name)
      ? Symbol[name]
      : createWellKnownSymbol('Symbol.' + name);
  } return WellKnownSymbolsStore[name];
};

});

// MODULE: ./node_modules/core-js/internals/whitespaces.js
var whitespaces_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

// a string of all valid unicode whitespaces
module.exports = '\u0009\u000A\u000B\u000C\u000D\u0020\u00A0\u1680\u2000\u2001\u2002' +
  '\u2003\u2004\u2005\u2006\u2007\u2008\u2009\u200A\u202F\u205F\u3000\u2028\u2029\uFEFF';

});

// MODULE: ./node_modules/core-js/internals/wrap-error-constructor-with-cause.js
var wrap_error_constructor_with_cause_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {

var getBuiltIn = (get_built_in_namespaceFn());
var hasOwn = (has_own_property_namespaceFn());
var createNonEnumerableProperty = (create_non_enumerable_property_namespaceFn());
var isPrototypeOf = (object_is_prototype_of_namespaceFn());
var setPrototypeOf = (object_set_prototype_of_namespaceFn());
var copyConstructorProperties = (copy_constructor_properties_namespaceFn());
var proxyAccessor = (proxy_accessor_namespaceFn());
var inheritIfRequired = (inherit_if_required_namespaceFn());
var normalizeStringArgument = (normalize_string_argument_namespaceFn());
var installErrorCause = (install_error_cause_namespaceFn());
var installErrorStack = (error_stack_install_namespaceFn());
var DESCRIPTORS = (descriptors_namespaceFn());
var IS_PURE = (is_pure_namespaceFn(1));

module.exports = function (FULL_NAME, wrapper, FORCED, IS_AGGREGATE_ERROR) {
  var STACK_TRACE_LIMIT = 'stackTraceLimit';
  var OPTIONS_POSITION = IS_AGGREGATE_ERROR ? 2 : 1;
  var path = FULL_NAME.split('.');
  var ERROR_NAME = path[path.length - 1];
  var OriginalError = getBuiltIn.apply(null, path);

  if (!OriginalError) return;

  var OriginalErrorPrototype = OriginalError.prototype;

  // V8 9.3- bug https://issues.chromium.org/issues/42201981
  if (!IS_PURE && hasOwn(OriginalErrorPrototype, 'cause')) delete OriginalErrorPrototype.cause;

  if (!FORCED) return OriginalError;

  var BaseError = getBuiltIn('Error');

  var WrappedError = wrapper(function (a, b) {
    var message = normalizeStringArgument(IS_AGGREGATE_ERROR ? b : a, undefined);
    var result = IS_AGGREGATE_ERROR ? new OriginalError(a) : new OriginalError();
    if (message !== undefined) createNonEnumerableProperty(result, 'message', message);
    installErrorStack(result, WrappedError, 2);
    if (this && isPrototypeOf(OriginalErrorPrototype, this)) inheritIfRequired(result, this, WrappedError);
    if (arguments.length > OPTIONS_POSITION) installErrorCause(result, arguments[OPTIONS_POSITION]);
    return result;
  });

  WrappedError.prototype = OriginalErrorPrototype;

  if (ERROR_NAME !== 'Error') {
    if (setPrototypeOf) setPrototypeOf(WrappedError, BaseError);
    else copyConstructorProperties(WrappedError, BaseError, { name: true });
  } else if (DESCRIPTORS && STACK_TRACE_LIMIT in OriginalError) {
    proxyAccessor(WrappedError, OriginalError, STACK_TRACE_LIMIT);
    proxyAccessor(WrappedError, OriginalError, 'prepareStackTrace');
  }

  copyConstructorProperties(WrappedError, OriginalError);

  if (!IS_PURE) try {
    // Safari 13- bug: WebAssembly errors does not have a proper `.name`
    if (OriginalErrorPrototype.name !== ERROR_NAME) {
      createNonEnumerableProperty(OriginalErrorPrototype, 'name', ERROR_NAME);
    }
    OriginalErrorPrototype.constructor = WrappedError;
  } catch (error) { /* empty */ }

  return WrappedError;
};

});

// MODULE: ./node_modules/core-js/modules/es.array.from.js
var es_array_from_namespaceFn = /*#__PURE__*/__webpack_require__.cw(() => {

var $ = (export_namespaceFn());
var from = (array_from_namespaceFn());
var checkCorrectnessOfIteration = (check_correctness_of_iteration_namespaceFn());
var ITERATOR_RESULT_WEBKIT_BUG = (iterator_result_webkit_bug_namespaceFn());
var fails = (fails_namespaceFn());
var wellKnownSymbol = (well_known_symbol_namespaceFn());

var ITERATOR = wellKnownSymbol('iterator');
var STOP = {};

// V8 ~ Chrome < 66 and Firefox < 77 lose an error of the callback when the iterator `return` is not callable.
// It also covers V8 calling `@@iterator` of a primitive with its wrapper object: a direct check of that needs
// a temporary method on a built-in prototype, which deoptimizes the prototype
var LOSES_CALLBACK_ERROR = fails(function () {
  var iterable = {};
  // eslint-disable-next-line unicorn/no-immediate-mutation -- ES3 syntax limitation
  iterable[ITERATOR] = function () {
    return { next: function () { return { done: false, value: 1 }; }, 'return': 1 };
  };
  try {
    // eslint-disable-next-line es/no-array-from -- required for testing
    Array.from(iterable, function () { throw STOP; });
  } catch (error) {
    if (error !== STOP) throw error;
  }
});

var INCORRECT_ITERATION = ITERATOR_RESULT_WEBKIT_BUG || LOSES_CALLBACK_ERROR || !checkCorrectnessOfIteration(function (iterable) {
  // eslint-disable-next-line es/no-array-from -- required for testing
  Array.from(iterable);
});

// `Array.from` method
// https://tc39.es/ecma262/#sec-array.from
$({ target: 'Array', stat: true, forced: INCORRECT_ITERATION }, {
  from: from
});

});

// MODULE: ./node_modules/core-js/modules/es.array.index-of.js
var es_array_index_of_namespaceFn = /*#__PURE__*/__webpack_require__.cw(() => {

/* eslint-disable es/no-array-prototype-indexof -- required for testing */
var $ = (export_namespaceFn());
var uncurryThis = (function_uncurry_this_clause_namespaceFn());
var isArray = (is_array_namespaceFn());
var $indexOf = (array_includes_namespaceFn().q);
var arrayMethodIsStrict = (array_method_is_strict_namespaceFn());
var fails = (fails_namespaceFn());

var nativeIndexOf = uncurryThis([].indexOf);

var NEGATIVE_ZERO = !!nativeIndexOf && 1 / nativeIndexOf([1], 1, -0) < 0;
var STRICT_METHOD = !!nativeIndexOf && arrayMethodIsStrict('indexOf');
// Safari < 14, PhantomJS, Hermes < 0.9, Rhino and MuJS convert `fromIndex` even if the array is empty
// https://bugs.webkit.org/show_bug.cgi?id=213715
var CONVERTS_FROM_INDEX_OF_EMPTY = STRICT_METHOD && fails(function () {
  // eslint-disable-next-line no-throw-literal -- required for testing
  nativeIndexOf([], 0, { valueOf: function () { throw 1; } });
});
// V8 < 4.8, FF < 50, IE, Edge < 15, Safari < 14, Rhino < 1.8 and MuJS do not apply 53-bit `ToLength` to array-likes;
// index `0` stops a `ToUint32` loop on the first iteration instead of scanning 2 ** 32 elements
// https://bugs.webkit.org/show_bug.cgi?id=211205
var INCORRECT_TO_LENGTH = STRICT_METHOD && fails(function () {
  return nativeIndexOf({ 0: 0, length: -1 }, 0) !== -1
    || nativeIndexOf({ 0: 0, 4294967296: 0, length: 4294967297 }, 0, 4294967296) !== 4294967296;
});
var FORCED = NEGATIVE_ZERO || CONVERTS_FROM_INDEX_OF_EMPTY || INCORRECT_TO_LENGTH || !STRICT_METHOD;

// `Array.prototype.indexOf` method
// https://tc39.es/ecma262/#sec-array.prototype.indexof
$({ target: 'Array', proto: true, forced: FORCED }, {
  indexOf: function indexOf(searchElement /* , fromIndex = 0 */) {
    var fromIndex = arguments.length > 1 ? arguments[1] : undefined;
    var type = typeof fromIndex;
    return STRICT_METHOD
      // Rhino 1.7.13 throws a Java exception in Array.isArray on an undefined receiver
      && (!INCORRECT_TO_LENGTH || this !== undefined && isArray(this))
      && (!CONVERTS_FROM_INDEX_OF_EMPTY
        || fromIndex === undefined || fromIndex === null || type === 'number' || type === 'string' || type === 'boolean')
      // convert -0 to +0, keep the native fast path when `this` and `fromIndex` avoid native bugs
      ? nativeIndexOf(this, searchElement, fromIndex) || 0
      : $indexOf(this, searchElement, fromIndex);
  }
});

});

// MODULE: ./node_modules/core-js/modules/es.array.push.js
var es_array_push_namespaceFn = /*#__PURE__*/__webpack_require__.cw(() => {

var $ = (export_namespaceFn());
var toObject = (to_object_namespaceFn());
var lengthOfArrayLike = (length_of_array_like_namespaceFn());
var setArrayLength = (array_set_length_namespaceFn());
var doesNotExceedSafeInteger = (does_not_exceed_safe_integer_namespaceFn(1));
var fails = (fails_namespaceFn());

// V8 ~ Chrome < 48, FF < 55, IE and Rhino 1.7.13
var INCORRECT_TO_LENGTH = fails(function () {
  return [].push.call({ length: 0x100000000 }, 1) !== 4294967297;
});

// V8 <= 121, Safari 14.1 - 15.x and Rhino; FF < 23 throws InternalError
// https://issues.chromium.org/issues/42202623
// https://github.com/mozilla/rhino/issues/2591
var properErrorOnNonWritableLength = function () {
  try {
    // eslint-disable-next-line es/no-object-defineproperty -- safe
    Object.defineProperty([], 'length', { writable: false }).push();
  } catch (error) {
    return error instanceof TypeError;
  }
};

var FORCED = INCORRECT_TO_LENGTH || !properErrorOnNonWritableLength();

// `Array.prototype.push` method
// https://tc39.es/ecma262/#sec-array.prototype.push
$({ target: 'Array', proto: true, arity: 1, forced: FORCED }, {
  // eslint-disable-next-line no-unused-vars -- required for `.length`
  push: function push(item) {
    var O = toObject(this);
    var len = lengthOfArrayLike(O);
    var argCount = arguments.length;
    doesNotExceedSafeInteger(len + argCount);
    for (var i = 0; i < argCount; i++) {
      O[len] = arguments[i];
      len++;
    }
    setArrayLength(O, len);
    return len;
  }
});

});

// MODULE: ./node_modules/core-js/modules/es.array.slice.js
var es_array_slice_namespaceFn = /*#__PURE__*/__webpack_require__.cw(() => {

var $ = (export_namespaceFn());
var globalThis = (global_this_namespaceFn());
var fails = (fails_namespaceFn());
var hasIndex = (array_has_index_namespaceFn());
var hasOwn = (has_own_property_namespaceFn());
var isArray = (is_array_namespaceFn());
var toAbsoluteIndex = (to_absolute_index_namespaceFn());
var lengthOfArrayLike = (length_of_array_like_namespaceFn());
var toIndexedObject = (to_indexed_object_namespaceFn());
var createProperty = (create_property_namespaceFn());
var getOwnPropertyNames = (object_get_own_property_names_namespaceFn().f);
var getPrototypeOf = (object_get_prototype_of_namespaceFn());
var setPrototypeOf = (object_set_prototype_of_namespaceFn());
var setArrayLength = (array_set_length_namespaceFn());
var arraySpeciesConstructor = (array_species_constructor_namespaceFn());
var arrayMethodHasSpeciesSupport = (array_method_has_species_support_namespaceFn());
var arrayMethodSetsPositiveLength = (array_method_sets_positive_length_namespaceFn());
var mayTruncateToNegativeZero = (may_truncate_to_negative_zero_namespaceFn(1));
var nativeSlice = (array_slice_namespaceFn());
var V8_VERSION = (environment_v8_version_namespaceFn());
var wellKnownSymbol = (well_known_symbol_namespaceFn());

// V8 3.15 - 3.29 can assign elements through inherited setters. Earlier versions can invoke
// accessors just by listing the names on Object.prototype. In NodeJS, environment-v8-version returns 1 for V8 3.x.
// https://github.com/v8/v8/commit/af824eab8f7910e75bb38ce915deb514e62a0be7
var versions = V8_VERSION === 1 && globalThis.process && globalThis.process.versions;
var CHECK_PROTOTYPES = V8_VERSION >= 25 && V8_VERSION < 40 || versions && /^3\.(?:1[5-9]|2\d)\./.test(versions.v8);
var ObjectPrototype = Object.prototype;
var $Array = Array;
var ArrayPrototype = $Array.prototype;
var SPECIES = wellKnownSymbol('species');
var max = Math.max;
var NO_PROXY = typeof globalThis.Proxy != 'function';

var isSimpleBound = function (value) {
  var type = typeof value;
  return value === undefined || value === null || type === 'number' || type === 'string' || type === 'boolean';
};

var HAS_SPECIES_SUPPORT = !CHECK_PROTOTYPES && arrayMethodHasSpeciesSupport('slice');

// An end that truncates to -0 is kept as -0: V8 5.1 - 6.3 set it as the `length` of the result,
// V8 6.4 - 8.1 pass it to the species constructor while elements follow the start.
// https://github.com/v8/v8/commit/b590679496e829fd2f88ba4494072f0196c979de
// https://issues.chromium.org/issues/42200281
var NEGATIVE_ZERO_END = HAS_SPECIES_SUPPORT && !arrayMethodSetsPositiveLength([].slice, [0, -0]);

// V8 5.1 - 6.3 skip writing the `length` of a species result when the end falls before the start, ChakraCore - of any
// empty one, so it fails the probe above too.
// https://github.com/v8/v8/commit/b590679496e829fd2f88ba4494072f0196c979de
// https://github.com/chakra-core/ChakraCore/blob/a75335bb5ab3905236902b2aede192ab64eed9df/lib/Runtime/Library/JavascriptArray.cpp#L6451-L6455
var SKIPS_EMPTY_LENGTH = HAS_SPECIES_SUPPORT && !arrayMethodSetsPositiveLength([].slice, [1, 0]);

// ChakraCore copies only up to the current length, so when the bounds conversion or the species lookup shrinks an array
// with indices on its own prototype, the inherited elements of the dropped range are lost
// https://github.com/chakra-core/ChakraCore/blob/a75335bb5ab3905236902b2aede192ab64eed9df/lib/Runtime/Library/JavascriptArray.cpp#L11318
var LOSES_INHERITED_ELEMENTS = HAS_SPECIES_SUPPORT && !!setPrototypeOf && fails(function () {
  var array = setPrototypeOf([0, 0], setPrototypeOf({ 1: 1 }, ArrayPrototype));
  var start = { valueOf: function () {
    array.length = 1;
    return 0;
  } };
  return nativeSlice(array, start)[1] !== 1;
});

// ChakraCore truncates the start of an array-like to 32 bits and does not read index 2 ** 32 - 1, which is not an
// array index; Firefox < 55 clamps array-like `length` to 32 bits and Safari < 14 converts it to a 32-bit unsigned integer
// https://github.com/chakra-core/ChakraCore/blob/a75335bb5ab3905236902b2aede192ab64eed9df/lib/Runtime/Library/JavascriptArray.cpp#L6445-L6446
// https://bugzilla.mozilla.org/show_bug.cgi?id=924058
// https://bugs.webkit.org/show_bug.cgi?id=211205
var LOSES_LARGE_INDICES = HAS_SPECIES_SUPPORT && fails(function () {
  var result = nativeSlice({ length: 4294967298, 4294967295: 1, 4294967296: 2 }, 4294967295);
  return result[0] !== 1 || result[1] !== 2;
});

var FORCED = !HAS_SPECIES_SUPPORT || NEGATIVE_ZERO_END || SKIPS_EMPTY_LENGTH || LOSES_INHERITED_ELEMENTS || LOSES_LARGE_INDICES;

// `Array.prototype.slice` method
// https://tc39.es/ecma262/#sec-array.prototype.slice
// fallback for not array-like ES3 strings and DOM objects
$({ target: 'Array', proto: true, forced: FORCED }, {
  slice: function slice(start, end) {
    var Species;
    // only an array with another prototype or an own `constructor` gets another species (unless `Array.prototype` or
    // `Array` is changed), so only there the native may keep -0 or skip writing `length`; the check calls no
    // `constructor` getter, a proxy sees its traps; ChakraCore loses inherited elements only of an array with another
    // prototype, large indices - of a non-array
    if (HAS_SPECIES_SUPPORT
      && !((SKIPS_EMPTY_LENGTH || NEGATIVE_ZERO_END && mayTruncateToNegativeZero(end)) && isArray(this)
        && (hasOwn(this, 'constructor') || getPrototypeOf(this) !== ArrayPrototype))
      && (!LOSES_INHERITED_ELEMENTS || !isArray(this) || getPrototypeOf(this) === ArrayPrototype)
      && (!LOSES_LARGE_INDICES || isArray(this))) {
      return nativeSlice(this, start, end);
    }
    // fast path for plain arrays on engines without proper `@@species` support (e.g. Hermes, Rhino, legacy engines);
    // primitive bounds cannot shrink the array, and branching on `end === undefined` avoids IE <= 8 treating it as 0
    // Rhino 1.7.13 throws a Java exception in Array.isArray on an undefined receiver
    if (!CHECK_PROTOTYPES && !HAS_SPECIES_SUPPORT && this !== undefined && isArray(this)
      && isSimpleBound(start) && isSimpleBound(end)
      && ArrayPrototype.constructor === $Array
      && !hasOwn(this, 'constructor') && getPrototypeOf(this) === ArrayPrototype
      && ((Species = $Array[SPECIES]) === $Array || Species === undefined || Species === null)) {
      return end === undefined ? nativeSlice(this, start) : nativeSlice(this, start, end);
    }
    var O = toIndexedObject(this);
    var length = lengthOfArrayLike(O);
    var k = toAbsoluteIndex(start, length);
    var fin = end === undefined ? length : toAbsoluteIndex(end, length);
    var Constructor = Species !== undefined ? Species : arraySpeciesConstructor(O);
    // Bound or species conversion may have shortened the source.
    // Keep sparse arrays fast. Old V8 lists indices first. Check after both conversions, which may add setters.
    if ((NO_PROXY || CHECK_PROTOTYPES) && Constructor === $Array && isArray(O) && fin <= O.length
      && (!CHECK_PROTOTYPES || !ArrayPrototype.length && getPrototypeOf(ArrayPrototype) === ObjectPrototype
        && !(getOwnPropertyNames(ObjectPrototype)[0] >= 0))) {
      return nativeSlice(O, k, fin);
    }
    var result = new Constructor(max(fin - k, 0));
    var n;
    for (n = 0; k < fin; k++, n++) if (hasIndex(O, k)) createProperty(result, n, O[k]);
    setArrayLength(result, n);
    return result;
  }
});

});

// MODULE: ./node_modules/core-js/modules/es.array.sort.js
var es_array_sort_namespaceFn = /*#__PURE__*/__webpack_require__.cw(() => {

var $ = (export_namespaceFn());
var hasIndex = (array_has_index_namespaceFn());
var createProperty = (create_property_namespaceFn());
var isArray = (is_array_namespaceFn());
var uncurryThis = (function_uncurry_this_namespaceFn());
var aCallable = (a_callable_namespaceFn(1));
var toObject = (to_object_namespaceFn());
var lengthOfArrayLike = (length_of_array_like_namespaceFn());
var deletePropertyOrThrow = (delete_property_or_throw_namespaceFn(1));
var toString = (to_string_namespaceFn());
var fails = (fails_namespaceFn());
var DESCRIPTORS = (descriptors_namespaceFn());
var internalSort = (array_sort_namespaceFn());
var arrayMethodIsStrict = (array_method_is_strict_namespaceFn());
var FF = (environment_ff_version_namespaceFn());
var IE_OR_EDGE = (environment_is_ie_or_edge_namespaceFn());
var V8 = (environment_v8_version_namespaceFn());
var WEBKIT = (environment_webkit_version_namespaceFn());

// eslint-disable-next-line es/no-object-defineproperty -- safe
var defineProperty = Object.defineProperty;
var test = [];
var nativeSort = uncurryThis(test.sort);

// IE8-
var FAILS_ON_UNDEFINED = fails(function () {
  test.sort(undefined);
});
// V8 bug
var FAILS_ON_NULL = fails(function () {
  test.sort(null);
});
// Old WebKit
var STRICT_METHOD = arrayMethodIsStrict('sort');

var STABLE_SORT = !fails(function () {
  // feature detection can be too slow, so check engines versions
  if (V8) return V8 < 70;
  if (FF && FF > 3) return;
  if (IE_OR_EDGE) return true;
  if (WEBKIT) return WEBKIT < 603;

  var result = '';
  var code, chr, value, index;

  // generate an array with more 512 elements (Chakra and old V8 fails only in this case)
  for (code = 65; code < 76; code++) {
    chr = String.fromCharCode(code);

    switch (code) {
      case 66: case 69: case 70: case 72: value = 3; break;
      case 68: case 71: value = 4; break;
      default: value = 2;
    }

    for (index = 0; index < 47; index++) {
      test.push({ k: chr + index, v: value });
    }
  }

  test.sort(function (a, b) { return b.v - a.v; });

  for (index = 0; index < test.length; index++) {
    chr = test[index].k.charAt(0);
    if (result.charAt(result.length - 1) !== chr) result += chr;
  }

  return result !== 'DGBEFHACIJK';
});

// https://github.com/tc39/ecma262/pull/4103
// Firefox < 52 (in 46 - 51 with a non-numeric comparator; in 15 unconditionally),
// Ladybird < 2026.48.0, Hermes and Rhino access index 0 for length 1
var ACCESSES_SINGLE_ELEMENT = STABLE_SORT && DESCRIPTORS && fails(function () {
  var noop = function () { return 0; };
  // eslint-disable-next-line no-throw-literal -- needed for testing
  var descriptor = { get: function () { throw 1; } };
  var array = defineProperty([0], 0, descriptor);
  var object = defineProperty({ length: 1 }, 0, descriptor);
  nativeSort(array);
  nativeSort(array, noop);
  nativeSort(object);
  nativeSort(object, noop);
});

var FORCED = FAILS_ON_UNDEFINED || !FAILS_ON_NULL || !STRICT_METHOD || !STABLE_SORT || ACCESSES_SINGLE_ELEMENT;

var getSortCompare = function (comparefn) {
  return function (x, y) {
    if (y === undefined) return -1;
    if (x === undefined) return 1;
    if (comparefn !== undefined) return +comparefn(x, y) || 0;
    var xString = toString(x);
    var yString = toString(y);
    return xString === yString ? 0 : xString > yString ? 1 : -1;
  };
};

// `Array.prototype.sort` method
// https://tc39.es/ecma262/#sec-array.prototype.sort
$({ target: 'Array', proto: true, forced: FORCED }, {
  sort: function sort(comparefn) {
    if (comparefn !== undefined) aCallable(comparefn);

    var array = toObject(this);

    var arrayLength;
    if (!STABLE_SORT || ACCESSES_SINGLE_ELEMENT) {
      arrayLength = lengthOfArrayLike(array);
      // https://github.com/tc39/ecma262/pull/4103
      if (arrayLength < 2) return array;
    }

    if (STABLE_SORT && (!ACCESSES_SINGLE_ELEMENT || isArray(array))) {
      return comparefn === undefined ? nativeSort(array) : nativeSort(array, comparefn);
    }

    var items = [];
    var itemsLength = 0;
    var index, element;

    for (index = 0; index < arrayLength; index++) {
      if (hasIndex(array, index)) {
        element = array[index];
        // avoid prototype index accessors on the scratch array while keeping packed writes in the common case
        if (hasIndex(items, itemsLength)) createProperty(items, itemsLength, element);
        else items[itemsLength] = element;
        itemsLength++;
      }
    }

    // Safari 5.1 does not update array `length` on `Object.defineProperty`
    items.length = itemsLength;

    internalSort(items, getSortCompare(comparefn));

    index = 0;

    while (index < itemsLength) array[index] = items[index++];
    while (index < arrayLength) deletePropertyOrThrow(array, index++);

    return array;
  }
});

});

// MODULE: ./node_modules/core-js/modules/es.error.cause.js
var es_error_cause_namespaceFn = /*#__PURE__*/__webpack_require__.cw(() => {

/* eslint-disable no-unused-vars -- required for functions `.length` */
var $ = (export_namespaceFn());
var globalThis = (global_this_namespaceFn());
var apply = (function_apply_namespaceFn());
var wrapErrorConstructorWithCause = (wrap_error_constructor_with_cause_namespaceFn());

var WEB_ASSEMBLY = 'WebAssembly';
var WebAssembly = globalThis[WEB_ASSEMBLY];

// eslint-disable-next-line es/no-error-cause -- feature detection
var FORCED = new Error('e', { cause: 7 }).cause !== 7;

var exportGlobalErrorCauseWrapper = function (ERROR_NAME, wrapper) {
  var O = {};
  // eslint-disable-next-line unicorn/no-immediate-mutation -- ES3 syntax limitation
  O[ERROR_NAME] = wrapErrorConstructorWithCause(ERROR_NAME, wrapper, FORCED);
  $({ global: true, constructor: true, arity: 1, forced: FORCED }, O);
};

var exportWebAssemblyErrorCauseWrapper = function (ERROR_NAME, wrapper) {
  if (WebAssembly && WebAssembly[ERROR_NAME]) {
    var O = {};
    // eslint-disable-next-line unicorn/no-immediate-mutation -- ES3 syntax limitation
    O[ERROR_NAME] = wrapErrorConstructorWithCause(WEB_ASSEMBLY + '.' + ERROR_NAME, wrapper, FORCED);
    $({ target: WEB_ASSEMBLY, stat: true, constructor: true, arity: 1, forced: FORCED }, O);
  }
};

// https://tc39.es/ecma262/#sec-nativeerror
exportGlobalErrorCauseWrapper('Error', function (init) {
  return function Error(message) { return apply(init, this, arguments); };
});
exportGlobalErrorCauseWrapper('EvalError', function (init) {
  return function EvalError(message) { return apply(init, this, arguments); };
});
exportGlobalErrorCauseWrapper('RangeError', function (init) {
  return function RangeError(message) { return apply(init, this, arguments); };
});
exportGlobalErrorCauseWrapper('ReferenceError', function (init) {
  return function ReferenceError(message) { return apply(init, this, arguments); };
});
exportGlobalErrorCauseWrapper('SyntaxError', function (init) {
  return function SyntaxError(message) { return apply(init, this, arguments); };
});
exportGlobalErrorCauseWrapper('TypeError', function (init) {
  return function TypeError(message) { return apply(init, this, arguments); };
});
exportGlobalErrorCauseWrapper('URIError', function (init) {
  return function URIError(message) { return apply(init, this, arguments); };
});
exportWebAssemblyErrorCauseWrapper('CompileError', function (init) {
  return function CompileError(message) { return apply(init, this, arguments); };
});
exportWebAssemblyErrorCauseWrapper('LinkError', function (init) {
  return function LinkError(message) { return apply(init, this, arguments); };
});
exportWebAssemblyErrorCauseWrapper('RuntimeError', function (init) {
  return function RuntimeError(message) { return apply(init, this, arguments); };
});

});

// MODULE: ./node_modules/core-js/modules/es.regexp.exec.js
var es_regexp_exec_namespaceFn = /*#__PURE__*/__webpack_require__.cw(() => {

var $ = (export_namespaceFn());
var exec = (regexp_exec_namespaceFn());
var isCallable = (is_callable_namespaceFn(1));
var getInternalState = (internal_state_namespaceFn().get);

var current = /./.exec;

var FORCED = current !== exec && !(isCallable(current) && getInternalState(current).patchedRegExpExec);

// `RegExp.prototype.exec` method
// https://tc39.es/ecma262/#sec-regexp.prototype.exec
// do not overwrite a compatible core-js wrapper installed after `internals/regexp-exec` was cached
$({ target: 'RegExp', proto: true, forced: FORCED }, {
  exec: exec
});

});

// MODULE: ./node_modules/core-js/modules/es.regexp.test.js
var es_regexp_test_namespaceFn = /*#__PURE__*/__webpack_require__.cw(() => {

// TODO: Remove from `core-js@4` since it's moved to entry points
(es_regexp_exec_namespaceFn());
var $ = (export_namespaceFn());
var anObject = (an_object_namespaceFn());
var toString = (to_string_namespaceFn());
var regExpExec = (regexp_exec_abstract_namespaceFn());
var UNSUPPORTED_DOT_ALL = (regexp_unsupported_dot_all_namespaceFn());

var DELEGATES_TO_EXEC = function () {
  var execCalled = false;
  var re = /[ac]/;
  re.exec = function () {
    execCalled = true;
    return /./.exec.apply(this, arguments);
  };
  return re.test('abc') === true && execCalled;
}();

// `RegExp.prototype.test` method
// https://tc39.es/ecma262/#sec-regexp.prototype.test
$({ target: 'RegExp', proto: true, forced: !DELEGATES_TO_EXEC || UNSUPPORTED_DOT_ALL }, {
  test: function test(S) {
    return regExpExec(anObject(this), toString(S)) !== null;
  }
});

});

// MODULE: ./node_modules/core-js/modules/es.string.replace.js
var es_string_replace_namespaceFn = /*#__PURE__*/__webpack_require__.cw(() => {

var globalThis = (global_this_namespaceFn());
var apply = (function_apply_namespaceFn());
var call = (function_call_namespaceFn());
var uncurryThis = (function_uncurry_this_namespaceFn());
var uncurryThisAccessor = (function_uncurry_this_accessor_namespaceFn());
var fixRegExpWellKnownSymbolLogic = (fix_regexp_well_known_symbol_logic_namespaceFn());
var fails = (fails_namespaceFn());
var anObject = (an_object_namespaceFn());
var isCallable = (is_callable_namespaceFn(1));
var classof = (classof_raw_namespaceFn());
var hasRegExpMatcher = (regexp_has_matcher_namespaceFn());
var isObject = (is_object_namespaceFn());
var toIntegerOrInfinity = (to_integer_or_infinity_namespaceFn());
var toLength = (to_length_namespaceFn());
var toString = (to_string_namespaceFn());
var requireObjectCoercible = (require_object_coercible_namespaceFn());
var advanceStringIndex = (advance_string_index_namespaceFn());
var getMethod = (get_method_namespaceFn(1));
var getPrototypeOf = (object_get_prototype_of_namespaceFn());
var getSubstitution = (get_substitution_namespaceFn());
var getRegExpFlags = (regexp_get_flags_namespaceFn());
var regExpExec = (regexp_exec_abstract_namespaceFn());
var wellKnownSymbol = (well_known_symbol_namespaceFn());

var REPLACE = wellKnownSymbol('replace');
// babel-minify and Closure Compiler can turn RegExp('(?=.)', 'gu') into /(?=.)/gu, a SyntaxError in engines without `u`.
var $RegExp = globalThis.RegExp;
var max = Math.max;
var min = Math.min;
var concat = uncurryThis([].concat);
var push = uncurryThis([].push);
var stringIndexOf = uncurryThis(''.indexOf);
var stringLastIndexOf = uncurryThis(''.lastIndexOf);
var stringSlice = uncurryThis(''.slice);

var maybeToString = function (it) {
  return it === undefined ? it : toString(it);
};

// IE <= 11 replaces $0 with the whole match, as if it was $&
// https://stackoverflow.com/questions/6024666/getting-ie-to-replace-a-regex-with-the-literal-string-0
var REPLACE_KEEPS_$0 = (function () {
  // eslint-disable-next-line regexp/prefer-escape-replacement-dollar-char -- required for testing
  return 'a'.replace(/./, '$0') === '$0';
})();

// Safari <= 13.0.3(?) substitutes nth capture where n>m with an empty string
var REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE = (function () {
  if (/./[REPLACE]) {
    return /./[REPLACE]('a', '$0') === '';
  }
  return false;
})();

// ChakraCore ignores the `u` flag in `AdvanceStringIndex` in both `String#replace` and `RegExp#@@replace`;
// JSC ignores it in `String#replace` before Safari 16.5 / Bun 0.7.1 (https://commits.webkit.org/264365@main).
// This probe misses empty replacements in Safari 16.5-17.6 and Bun 0.7.1-1.1.0 (WebKit 276031@main).
// Avoid an empty match at the end of the string. Older core-js polyfills can loop there.
var unicodeRe;
try {
  unicodeRe = $RegExp('(?=.)', 'gu');
} catch (error) { /* no native u flag */ }
var UNICODE_STRING_BUG = unicodeRe && fails(function () {
  return '\uD83D\uDE00'.replace(unicodeRe, '-') !== '-\uD83D\uDE00';
});
var UNICODE_REPLACE_BUG = UNICODE_STRING_BUG && fails(function () {
  return unicodeRe[REPLACE]('\uD83D\uDE00', '-') !== '-\uD83D\uDE00';
});

// Reuse the named groups probe to check that an empty Unicode match advances past the end.
// core-js < 3.49 can loop here after another copy replaces `exec`. Stop on the second call
// and avoid delegating back to the broken @@replace.
var REPLACE_SUPPORTS_NAMED_GROUPS = !fails(function () {
  var re = unicodeRe || /./;
  var calls = 0;
  re.exec = function () {
    if (calls++) {
      if (this.lastIndex === 0) UNICODE_REPLACE_BUG = true;
      return null;
    }
    var result = [''];
    result.groups = { a: '7' };
    return result;
  };
  return ''.replace(re, '$<a>') !== '7';
});

// Safari and Bun < 1.4.0 ignore lastIndex for a non-global sticky RegExp in String#replace.
// https://bugs.webkit.org/show_bug.cgi?id=297193
var stickyRe, globalStickyRe;
if (!UNICODE_REPLACE_BUG) try {
  stickyRe = $RegExp('a', 'y');
  globalStickyRe = $RegExp('a', 'gy');
} catch (error) { /* no native y flag */ }
var STICKY_STRING_BUG = stickyRe && fails(function () {
  stickyRe.lastIndex = 1;
  return 'aa'.replace(stickyRe, 'b') !== 'ab' || stickyRe.lastIndex !== 2;
});
var REPLACE_BUGS = !REPLACE_SUPPORTS_NAMED_GROUPS || !REPLACE_KEEPS_$0 ||
  REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE || UNICODE_REPLACE_BUG;
// Rhino 1.9.1-1.9.3 starts a global sticky replacement at lastIndex instead of 0.
var STICKY_REPLACE_BUG = !REPLACE_BUGS && globalStickyRe && fails(function () {
  globalStickyRe.lastIndex = 1;
  return globalStickyRe[REPLACE]('aa', 'b') !== 'bb' || globalStickyRe.lastIndex !== 0;
});

// @@replace logic
fixRegExpWellKnownSymbolLogic('replace', function (_, nativeReplace, maybeCallNative, nonDelegating, onlyStringForced, delegatesToExec) {
  // IE, EdgeHTML, V8 < 5.0, Firefox < 49 and Safari < 10 handle RegExp
  // without `@@replace`, even when an older core-js adds symbol delegation.
  var FALLBACK_TO_REGEXP = nonDelegating || !fails(function () {
    var re = /a/;
    re[REPLACE] = undefined;
    return call(nativeReplace, 'a', re, 'b') !== 'b';
  });
  var UNSAFE_SUBSTITUTE = REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE ? '$' : '$0';
  var ObjectPrototype = Object.prototype;
  var RegExpPrototype = $RegExp.prototype;
  var nativeRegExpReplace = RegExpPrototype[REPLACE];
  var toSource = RegExpPrototype.toSource;
  var $nativeReplace = uncurryThis(nativeReplace);
  var getGlobal = uncurryThisAccessor(RegExpPrototype, 'global', 'get');
  var getSticky = uncurryThisAccessor(RegExpPrototype, 'sticky', 'get');

  return [
    // `String.prototype.replace` method
    // https://tc39.es/ecma262/#sec-string.prototype.replace
    function replace(searchValue, replaceValue) {
      var O = requireObjectCoercible(this);
      var isObjectSearch = isObject(searchValue);
      // Older JSC also needs the Unicode workaround, even if coercion changes the flags.
      if (onlyStringForced && !UNICODE_STRING_BUG && getGlobal && getSticky) {
        var buggy = false;
        if (isObjectSearch) try {
          // Avoid throwing on plain objects, but include RegExp subclasses.
          buggy = getPrototypeOf(searchValue) !== ObjectPrototype && getSticky(searchValue) && !getGlobal(searchValue);
        } catch (error) { /* non-RegExp or Proxy without internal slot */ }
        if (!buggy) return $nativeReplace(this, searchValue, replaceValue);
      }
      var replacer = isObjectSearch ? getMethod(searchValue, REPLACE) : undefined;
      if (replacer !== undefined) return call(replacer, searchValue, O, replaceValue);
      var S = toString(O);
      // A foreign RegExp can lack `@@replace`. An explicit null disables it.
      if (
        FALLBACK_TO_REGEXP && isObjectSearch &&
        (hasRegExpMatcher ? hasRegExpMatcher(searchValue) : classof(searchValue) === 'RegExp') &&
        !(REPLACE in searchValue)
      ) return call(nativeReplace, S, searchValue, replaceValue);
      // Node 0.12 and 4 skip replacement coercion if the search fails.
      return call(nativeReplace, S, toString(searchValue), isCallable(replaceValue) ? replaceValue : toString(replaceValue));
    },
    // `RegExp.prototype[@@replace]` method
    // https://tc39.es/ecma262/#sec-regexp.prototype-%symbol.replace%
    function (string, replaceValue) {
      var rx = anObject(this);
      var S = toString(string);

      var functionalReplace = isCallable(replaceValue);
      if (!functionalReplace) replaceValue = toString(replaceValue);
      // Keep Rhino's native handling of negative lastIndex outside gy. Its toSource
      // exposes the matcher's flags without invoking the flags getter twice.
      if (STICKY_REPLACE_BUG && delegatesToExec && isCallable(toSource)) {
        var literal;
        try {
          literal = call(toSource, rx);
        } catch (error) { /* generic receiver */ }
        var start = literal ? stringLastIndexOf(literal, '/') + 1 : 0;
        if (!literal || !~stringIndexOf(literal, 'g', start) || !~stringIndexOf(literal, 'y', start)) {
          return call(nativeRegExpReplace, rx, S, replaceValue);
        }
      }
      var flags = toString(getRegExpFlags(rx));

      if (
        // On ChakraCore a previous core-js wrapper would read `exec` again, even without `u`.
        !UNICODE_REPLACE_BUG && !STICKY_REPLACE_BUG &&
        typeof replaceValue == 'string' &&
        !~stringIndexOf(replaceValue, UNSAFE_SUBSTITUTE) &&
        !~stringIndexOf(replaceValue, '$<') &&
        !~stringIndexOf(flags, 'y')
      ) {
        var res = maybeCallNative(nativeReplace, rx, S, replaceValue);
        if (res.done) return res.value;
      }

      var global = !!~stringIndexOf(flags, 'g');
      var fullUnicode;
      if (global) {
        fullUnicode = !!~stringIndexOf(flags, 'u') || !!~stringIndexOf(flags, 'v');
        rx.lastIndex = 0;
      }

      var results = [];
      var result;
      while (true) {
        result = regExpExec(rx, S);
        if (result === null) break;

        push(results, result);
        if (!global) break;

        var matchStr = toString(result[0]);
        if (matchStr === '') rx.lastIndex = advanceStringIndex(S, toLength(rx.lastIndex), fullUnicode);
      }

      var accumulatedResult = '';
      var nextSourcePosition = 0;
      for (var i = 0; i < results.length; i++) {
        result = results[i];

        var resultLength = toLength(result.length);
        var matched = toString(result[0]);
        var position = max(min(toIntegerOrInfinity(result.index), S.length), 0);
        var captures = [];
        var replacement;
        // NOTE: This is equivalent to
        //   captures = result.slice(1).map(maybeToString)
        // but for some reason `nativeSlice.call(result, 1, result.length)` (called in
        // the slice polyfill when slicing native arrays) "doesn't work" in safari 9 and
        // causes a crash (https://pastebin.com/N21QzeQA) when trying to debug it.
        for (var j = 1; j < resultLength; j++) push(captures, maybeToString(result[j]));
        var namedCaptures = result.groups;
        if (functionalReplace) {
          var replacerArgs = concat([matched], captures, position, S);
          if (namedCaptures !== undefined) push(replacerArgs, namedCaptures);
          replacement = toString(apply(replaceValue, undefined, replacerArgs));
        } else {
          replacement = getSubstitution(matched, S, position, captures, namedCaptures, replaceValue);
        }
        if (position >= nextSourcePosition) {
          accumulatedResult += stringSlice(S, nextSourcePosition, position) + replacement;
          nextSourcePosition = position + matched.length;
        }
      }

      return accumulatedResult + stringSlice(S, nextSourcePosition);
    }
  ];
}, REPLACE_BUGS, UNICODE_STRING_BUG || STICKY_STRING_BUG, STICKY_REPLACE_BUG);

});

// MODULE: ./node_modules/core-js/modules/es.string.trim.js
var es_string_trim_namespaceFn = /*#__PURE__*/__webpack_require__.cw(() => {

var $ = (export_namespaceFn());
var $trim = (string_trim_namespaceFn().B);
var forcedStringTrimMethod = (string_trim_forced_namespaceFn());

// `String.prototype.trim` method
// https://tc39.es/ecma262/#sec-string.prototype.trim
$({ target: 'String', proto: true, forced: forcedStringTrimMethod('trim') }, {
  trim: function trim() {
    return $trim(this);
  }
});

});

// MODULE: ./node_modules/core-js/modules/web.dom-exception.constructor.js
var web_dom_exception_constructor_namespaceFn = /*#__PURE__*/__webpack_require__.cw(() => {

var $ = (export_namespaceFn());
var globalThis = (global_this_namespaceFn());
var getBuiltIn = (get_built_in_namespaceFn());
var postMessage = (message_channel_post_namespaceFn());
var fails = (fails_namespaceFn());
var create = (object_create_namespaceFn());
var getPrototypeOf = (object_get_prototype_of_namespaceFn());
var setPrototypeOf = (object_set_prototype_of_namespaceFn());
var createPropertyDescriptor = (create_property_descriptor_namespaceFn());
var defineProperty = (object_define_property_namespaceFn().f);
var defineBuiltIn = (define_built_in_namespaceFn());
var defineBuiltInAccessor = (define_built_in_accessor_namespaceFn());
var hasOwn = (has_own_property_namespaceFn());
var anInstance = (an_instance_namespaceFn());
var anObject = (an_object_namespaceFn());
var errorToString = (error_to_string_namespaceFn());
var normalizeStringArgument = (normalize_string_argument_namespaceFn());
var DOMExceptionConstants = (dom_exception_constants_namespaceFn(1));
var clearErrorStack = (error_stack_clear_namespaceFn());
var ERROR_STACK_INSTALLABLE = (error_stack_installable_namespaceFn());
var InternalStateModule = (internal_state_namespaceFn());
var DESCRIPTORS = (descriptors_namespaceFn());
var IS_PURE = (is_pure_namespaceFn(1));

var DOM_EXCEPTION = 'DOMException';
var DATA_CLONE_ERR = 'DATA_CLONE_ERR';
var DATA_CLONE_ERROR = 'DataCloneError';
var Error = clearErrorStack.UnwrappedError || getBuiltIn('Error');
var isError = globalThis.Error && globalThis.Error.isError;
var USE_ERROR = !!(setPrototypeOf && isError && !isError.sham);
// NodeJS < 17.0 does not expose `DOMException` to global
var NativeDOMException = getBuiltIn(DOM_EXCEPTION) || (function () {
  try {
    // eslint-disable-next-line es/no-weak-map -- safe
    postMessage(new WeakMap());
  } catch (error) {
    if (error.name === DATA_CLONE_ERROR && error.code === 25) return error.constructor;
  }
})();
var NativeDOMExceptionPrototype = NativeDOMException && NativeDOMException.prototype;
var ErrorPrototype = Error.prototype;
var setInternalState = InternalStateModule.set;
var getInternalState = InternalStateModule.getterFor(DOM_EXCEPTION);

var codeFor = function (name) {
  return hasOwn(DOMExceptionConstants, name) && DOMExceptionConstants[name].m ? DOMExceptionConstants[name].c : 0;
};

var $DOMException = function DOMException() {
  anInstance(this, DOMExceptionPrototype);
  var argumentsLength = arguments.length;
  var message = normalizeStringArgument(argumentsLength < 1 ? undefined : arguments[0]);
  var name = normalizeStringArgument(argumentsLength < 2 ? undefined : arguments[1], 'Error');
  var code = codeFor(name);
  var that = USE_ERROR ? setPrototypeOf(new Error(), getPrototypeOf(this)) : this;
  setInternalState(that, {
    type: DOM_EXCEPTION,
    name: name,
    message: message,
    code: code
  });
  if (!DESCRIPTORS) {
    that.name = name;
    that.message = message;
    that.code = code;
  } else if (USE_ERROR && hasOwn(that, 'message')) {
    // Safari 5.1 creates an own `message` property on `new Error()` that shadows the prototype getter
    delete that.message;
  }
  if (ERROR_STACK_INSTALLABLE) {
    var error = new Error(message);
    error.name = name;
    // V8 5.4-11.4 formats the existing lazy `stack` on `defineProperty`, invoking subclass `name`/`message` getters
    if (USE_ERROR) delete that.stack;
    defineProperty(that, 'stack', createPropertyDescriptor(1, clearErrorStack(error.stack, 1, name + message)));
  }
  return that;
};

var DOMExceptionPrototype = $DOMException.prototype = create(ErrorPrototype);

var createGetterDescriptor = function (get) {
  return { enumerable: true, configurable: true, get: get };
};

var getterFor = function (key) {
  return createGetterDescriptor(function () {
    return getInternalState(this)[key];
  });
};

if (DESCRIPTORS) {
  // `DOMException.prototype.code` getter
  defineBuiltInAccessor(DOMExceptionPrototype, 'code', getterFor('code'));
  // `DOMException.prototype.message` getter
  defineBuiltInAccessor(DOMExceptionPrototype, 'message', getterFor('message'));
  // `DOMException.prototype.name` getter
  defineBuiltInAccessor(DOMExceptionPrototype, 'name', getterFor('name'));
}

defineProperty(DOMExceptionPrototype, 'constructor', createPropertyDescriptor(1, $DOMException));

// FF36- DOMException is a function, but can't be constructed
var INCORRECT_CONSTRUCTOR = fails(function () {
  return !(new NativeDOMException() instanceof Error);
});

// Safari 10.1 / Chrome 32- / IE8- DOMException.prototype.toString bugs
var INCORRECT_TO_STRING = INCORRECT_CONSTRUCTOR || fails(function () {
  return ErrorPrototype.toString !== errorToString || String(new NativeDOMException(1, 2)) !== '2: 1';
});

// Deno 1.6.3- DOMException.prototype.code just missed
var INCORRECT_CODE = INCORRECT_CONSTRUCTOR || fails(function () {
  return new NativeDOMException(1, DATA_CLONE_ERROR).code !== 25;
});

// Deno 1.6.3- DOMException constants just missed
var MISSED_CONSTANTS = INCORRECT_CONSTRUCTOR
  || NativeDOMException[DATA_CLONE_ERR] !== 25
  || NativeDOMExceptionPrototype[DATA_CLONE_ERR] !== 25;

var FORCED_CONSTRUCTOR = IS_PURE ? INCORRECT_TO_STRING || INCORRECT_CODE || MISSED_CONSTANTS : INCORRECT_CONSTRUCTOR;
// not read back from the global after the export: Safari 26 can still return the replaced native there
var PolyfilledDOMException = FORCED_CONSTRUCTOR ? $DOMException : NativeDOMException;

// `DOMException` constructor
// https://webidl.spec.whatwg.org/#idl-DOMException
$({ global: true, constructor: true, forced: FORCED_CONSTRUCTOR }, {
  DOMException: PolyfilledDOMException
});

var PolyfilledDOMExceptionPrototype = PolyfilledDOMException.prototype;

if (INCORRECT_TO_STRING && (IS_PURE || NativeDOMException === PolyfilledDOMException)) {
  defineBuiltIn(PolyfilledDOMExceptionPrototype, 'toString', errorToString);
}

if (INCORRECT_CODE && DESCRIPTORS && NativeDOMException === PolyfilledDOMException) {
  defineBuiltInAccessor(PolyfilledDOMExceptionPrototype, 'code', createGetterDescriptor(function () {
    return codeFor(anObject(this).name);
  }));
}

// `DOMException` constants
for (var key in DOMExceptionConstants) if (hasOwn(DOMExceptionConstants, key)) {
  var constant = DOMExceptionConstants[key];
  var constantName = constant.s;
  var descriptor = createPropertyDescriptor(6, constant.c);
  if (!hasOwn(PolyfilledDOMException, constantName)) {
    defineProperty(PolyfilledDOMException, constantName, descriptor);
  }
  if (!hasOwn(PolyfilledDOMExceptionPrototype, constantName)) {
    defineProperty(PolyfilledDOMExceptionPrototype, constantName, descriptor);
  }
}

});

// MODULE: ./node_modules/core-js/modules/web.dom-exception.stack.js
var web_dom_exception_stack_namespaceFn = /*#__PURE__*/__webpack_require__.cw(() => {

var $ = (export_namespaceFn());
var globalThis = (global_this_namespaceFn());
var getBuiltIn = (get_built_in_namespaceFn());
var createPropertyDescriptor = (create_property_descriptor_namespaceFn());
var defineProperty = (object_define_property_namespaceFn().f);
var hasOwn = (has_own_property_namespaceFn());
var anInstance = (an_instance_namespaceFn());
var inheritIfRequired = (inherit_if_required_namespaceFn());
var normalizeStringArgument = (normalize_string_argument_namespaceFn());
var DOMExceptionConstants = (dom_exception_constants_namespaceFn(1));
var clearErrorStack = (error_stack_clear_namespaceFn());
var DESCRIPTORS = (descriptors_namespaceFn());
var IS_PURE = (is_pure_namespaceFn(1));

var DOM_EXCEPTION = 'DOMException';
var Error = clearErrorStack.UnwrappedError || getBuiltIn('Error');
var NativeDOMException = getBuiltIn(DOM_EXCEPTION);

var $DOMException = function DOMException() {
  anInstance(this, DOMExceptionPrototype);
  var argumentsLength = arguments.length;
  var message = normalizeStringArgument(argumentsLength < 1 ? undefined : arguments[0]);
  var name = normalizeStringArgument(argumentsLength < 2 ? undefined : arguments[1], 'Error');
  var that = new NativeDOMException(message, name);
  var error = new Error(message);
  error.name = name;
  defineProperty(that, 'stack', createPropertyDescriptor(1, clearErrorStack(error.stack, 1, name + message)));
  inheritIfRequired(that, this, $DOMException);
  return that;
};

var DOMExceptionPrototype = $DOMException.prototype = NativeDOMException.prototype;

var ERROR_HAS_STACK = 'stack' in new Error(DOM_EXCEPTION);
var DOM_EXCEPTION_HAS_STACK = 'stack' in new NativeDOMException(1, 2);

// eslint-disable-next-line es/no-object-getownpropertydescriptor -- safe
var descriptor = DESCRIPTORS && Object.getOwnPropertyDescriptor(globalThis, DOM_EXCEPTION);

// Bun ~ 0.1.1 DOMException have incorrect descriptor and we can't redefine it
// https://github.com/oven-sh/bun/issues/399
var BUGGY_DESCRIPTOR = !!descriptor && !(descriptor.writable && descriptor.configurable);

var FORCED_CONSTRUCTOR = ERROR_HAS_STACK && !BUGGY_DESCRIPTOR && !DOM_EXCEPTION_HAS_STACK;
// not read back from the global after the export: Safari 26 can still return the replaced native there
var PolyfilledDOMException = FORCED_CONSTRUCTOR ? $DOMException : NativeDOMException;

// `DOMException` constructor patch for `.stack` where it's required
// https://webidl.spec.whatwg.org/#es-DOMException-specialness
$({ global: true, constructor: true, forced: IS_PURE || FORCED_CONSTRUCTOR }, { // TODO: fix export logic
  DOMException: PolyfilledDOMException
});

var PolyfilledDOMExceptionPrototype = PolyfilledDOMException.prototype;

if (PolyfilledDOMExceptionPrototype.constructor !== PolyfilledDOMException) {
  if (!IS_PURE) {
    defineProperty(PolyfilledDOMExceptionPrototype, 'constructor', createPropertyDescriptor(1, PolyfilledDOMException));
  }

  for (var key in DOMExceptionConstants) if (hasOwn(DOMExceptionConstants, key)) {
    var constant = DOMExceptionConstants[key];
    var constantName = constant.s;
    if (!hasOwn(PolyfilledDOMException, constantName)) {
      defineProperty(PolyfilledDOMException, constantName, createPropertyDescriptor(6, constant.c));
    }
  }
}

});

// MODULE: ./node_modules/core-js/modules/web.dom-exception.to-string-tag.js
var web_dom_exception_to_string_tag_namespaceFn = /*#__PURE__*/__webpack_require__.cw(() => {

var getBuiltIn = (get_built_in_namespaceFn());
var setToStringTag = (set_to_string_tag_namespaceFn());

var DOM_EXCEPTION = 'DOMException';

// `DOMException.prototype[@@toStringTag]` property
setToStringTag(getBuiltIn(DOM_EXCEPTION), DOM_EXCEPTION);

});

// MODULE: ./node_modules/core-js/modules/web.self.js
var web_self_namespaceFn = /*#__PURE__*/__webpack_require__.cw(() => {

var $ = (export_namespaceFn());
var globalThis = (global_this_namespaceFn());
var call = (function_call_namespaceFn());
var defineBuiltInAccessor = (define_built_in_accessor_namespaceFn());
var DESCRIPTORS = (descriptors_namespaceFn());
var fails = (fails_namespaceFn());

var $TypeError = TypeError;
// eslint-disable-next-line es/no-object-defineproperty -- safe
var defineProperty = Object.defineProperty;
var INCORRECT_VALUE = globalThis.self !== globalThis;
var selfGlobalReceiver;

var validateReceiver = function (receiver) {
  if (receiver === undefined || receiver === null || receiver === selfGlobalReceiver) return globalThis;
  // approximate foreign globals by their Math
  if (receiver === globalThis || typeof receiver.Math == 'object') return receiver;
  throw new $TypeError('Illegal invocation');
};

// `self` getter
// https://html.spec.whatwg.org/multipage/nav-history-apis.html#dom-self
try {
  if (DESCRIPTORS) {
    // eslint-disable-next-line es/no-object-getownpropertydescriptor -- safe
    var descriptor = Object.getOwnPropertyDescriptor(globalThis, 'self');
    // some engines have `self`, but with incorrect descriptor or receiver checks
    // https://github.com/denoland/deno/issues/15765
    if (INCORRECT_VALUE || !descriptor || !descriptor.get || !descriptor.enumerable || !fails(function () {
      // Bun and Deno getters accept invalid receivers
      // https://github.com/oven-sh/bun/issues/47793
      // https://github.com/denoland/deno/issues/37119
      call(descriptor.get, {});
    })) {
      defineBuiltInAccessor(globalThis, 'self', {
        get: function self() {
          if (selfGlobalReceiver === undefined) selfGlobalReceiver = this;
          return validateReceiver(this);
        },
        set: function self(value) {
          var target = validateReceiver(this);
          // FF < 12 overwrites the property replaced in its own setter with the setter result, unless the setter deletes it
          delete target.self;
          defineProperty(target, 'self', {
            value: value,
            writable: true,
            configurable: true,
            enumerable: true
          });
        },
        configurable: true,
        enumerable: true
      });
      // Node vm contexts may pass a different receiver; capture it during initialization
      // the assignment preserves the read when minifying
      selfGlobalReceiver = globalThis.self && selfGlobalReceiver;
    }
  } else $({ global: true, enumerable: true, forced: INCORRECT_VALUE }, {
    self: globalThis
  });
} catch (error) { /* empty */ }

});

;// ./node_modules/core-js/modules/es.array.push.js
es_array_push_namespaceFn();

;// ./node_modules/core-js/modules/es.array.slice.js
es_array_slice_namespaceFn();

;// ./node_modules/core-js/modules/es.regexp.exec.js
es_regexp_exec_namespaceFn();

;// ./node_modules/core-js/modules/es.regexp.test.js
es_regexp_test_namespaceFn();

;// ./node_modules/core-js/modules/web.self.js
web_self_namespaceFn();

;// ./node_modules/@mrhenry/core-web/modules/~element-qsa-scope.js





/**
 * @license
 * Author : https://github.com/jonathantneal
 * https://github.com/jonathantneal/element-qsa-scope/blob/master/LICENSE.md
 * # CC0 1.0 Universal License
 * Public Domain Dedication
 * The person(s) who associated a work with this deed has dedicated the work to the public domain by waiving all of his or her rights to the work worldwide under copyright law, including all related and neighboring rights, to the extent allowed by law.
 * You can copy, modify, distribute and perform the work, even for commercial purposes, all without asking permission.
 * In no way are the patent or trademark rights of any person affected by CC0, nor are the rights that other persons may have in the work or in how the work is used, such as publicity or privacy rights.
 * Unless expressly stated otherwise, the person(s) who associated a work with this deed makes no warranties about the work, and disclaims liability for all uses of the work, to the fullest extent permitted by applicable law.
 * When using or citing the work, you should not imply endorsement by the author or the affirmer.
 * This is a [human-readable summary of the Legal Code](//creativecommons.org/publicdomain/zero/1.0/) ([read the full text](//creativecommons.org/publicdomain/zero/1.0/)).
 */
(function (global) {
  try {
    document.querySelector(':scope *');
  } catch (_) {
    var scopeTest = /:scope(?![\w-])/i;
    var querySelectorWithScope = polyfill(global.Element.prototype.querySelector);
    global.Element.prototype.querySelector = function querySelector(selectors) {
      return querySelectorWithScope.apply(this, arguments);
    };
    var querySelectorAllWithScope = polyfill(global.Element.prototype.querySelectorAll);
    global.Element.prototype.querySelectorAll = function querySelectorAll(selectors) {
      return querySelectorAllWithScope.apply(this, arguments);
    };
    if (global.Element.prototype.matches) {
      var matchesWithScope = polyfill(global.Element.prototype.matches);
      global.Element.prototype.matches = function matches(selectors) {
        return matchesWithScope.apply(this, arguments);
      };
    }
    if (global.Element.prototype.closest) {
      var closestWithScope = polyfill(global.Element.prototype.closest);
      global.Element.prototype.closest = function closest(selectors) {
        return closestWithScope.apply(this, arguments);
      };
    }
    function replaceScopeWithAttr(query, attr) {
      var parts = [];
      var current = '';
      var escaped = false;
      var quoted = false;
      var quotedMark = false;
      var bracketed = 0;
      for (var i = 0; i < query.length; i++) {
        var char = query[i];
        if (escaped) {
          current += char;
          escaped = false;
          continue;
        }
        if (quoted) {
          if (char === quotedMark) {
            quoted = false;
          }
          current += char;
          continue;
        }
        if (current.toLowerCase() === ':scope' && !bracketed && /^[\[\.\:\\"\s|+>~#&,)]/.test(char || '')) {
          parts.push(current.slice(0, current.length - 6));
          parts.push('[' + attr + ']');
          current = '';
        }
        switch (char) {
          case ':':
            parts.push(current);
            current = '';
            current += char;
            continue;
          case '\\':
            current += char;
            escaped = true;
            continue;
          case '"':
          case "'":
            current += char;
            quoted = true;
            quotedMark = char;
            continue;
          case '[':
            current += char;
            bracketed++;
            continue;
          case "]":
            current += char;
            if (bracketed > 0) {
              bracketed--;
            }
            continue;
          default:
            current += char;
            continue;
        }
      }
      if (current.toLowerCase() === ':scope') {
        parts.push(current.slice(0, current.length - 6));
        parts.push('[' + attr + ']');
        current = '';
      }
      if (parts.length === 0) {
        return query;
      }
      return parts.join('') + current;
    }
    function polyfill(qsa) {
      return function (selectors) {
        if (!selectors) {
          return qsa.apply(this, arguments);
        }
        var selectorsString = String(selectors);
        if (!selectorsString || !scopeTest.test(selectorsString)) {
          return qsa.apply(this, arguments);
        }
        var attr = 'q' + (Math.floor(Math.random() * 9000000) + 2000000);
        arguments[0] = replaceScopeWithAttr(selectorsString, attr);
        this.setAttribute(attr, '');
        var elementOrNodeList = qsa.apply(this, arguments);
        this.removeAttribute(attr);
        return elementOrNodeList;
      };
    }
  }
})(self);
;// ./node_modules/core-js/modules/es.error.cause.js
es_error_cause_namespaceFn();

;// ./node_modules/core-js/modules/es.array.index-of.js
es_array_index_of_namespaceFn();

;// ./node_modules/core-js/modules/es.string.replace.js
es_string_replace_namespaceFn();

;// ./node_modules/core-js/modules/es.string.trim.js
es_string_trim_namespaceFn();

;// ./node_modules/core-js/modules/web.dom-exception.constructor.js
web_dom_exception_constructor_namespaceFn();

;// ./node_modules/core-js/modules/web.dom-exception.stack.js
web_dom_exception_stack_namespaceFn();

;// ./node_modules/core-js/modules/web.dom-exception.to-string-tag.js
web_dom_exception_to_string_tag_namespaceFn();

;// ./node_modules/@mrhenry/core-web/modules/~element-qsa-has.js












(function (global) {
  try {
    global.document.querySelector(':has(*, :does-not-exist, > *)');
    if (!global.document.querySelector(':has(:scope *)') && CSS.supports('selector(:has(div))')) {
      return;
    }
  } catch (_) {}
  var querySelectorWithHasElement = polyfill(global.Element.prototype.querySelector);
  global.Element.prototype.querySelector = function querySelector(selectors) {
    return querySelectorWithHasElement.apply(this, arguments);
  };
  var querySelectorAllWithHasElement = polyfill(global.Element.prototype.querySelectorAll);
  global.Element.prototype.querySelectorAll = function querySelectorAll(selectors) {
    return querySelectorAllWithHasElement.apply(this, arguments);
  };
  if (global.Element.prototype.matches) {
    var matchesWithHasElement = polyfill(global.Element.prototype.matches);
    global.Element.prototype.matches = function matches(selectors) {
      return matchesWithHasElement.apply(this, arguments);
    };
  }
  if (global.Element.prototype.closest) {
    var closestWithHasElement = polyfill(global.Element.prototype.closest);
    global.Element.prototype.closest = function closest(selectors) {
      return closestWithHasElement.apply(this, arguments);
    };
  }
  if ('Document' in global && 'prototype' in global.Document) {
    var querySelectorWithHasDocument = polyfill(global.Document.prototype.querySelector);
    global.Document.prototype.querySelector = function querySelector(selectors) {
      return querySelectorWithHasDocument.apply(this, arguments);
    };
    var querySelectorAllWithHasDocument = polyfill(global.Document.prototype.querySelectorAll);
    global.Document.prototype.querySelectorAll = function querySelectorAll(selectors) {
      return querySelectorAllWithHasDocument.apply(this, arguments);
    };
    if (global.Document.prototype.matches) {
      var matchesWithHasDocument = polyfill(global.Document.prototype.matches);
      global.Document.prototype.matches = function matches(selectors) {
        return matchesWithHasDocument.apply(this, arguments);
      };
    }
    if (global.Document.prototype.closest) {
      var closestWithHasDocument = polyfill(global.Document.prototype.closest);
      global.Document.prototype.closest = function closest(selectors) {
        return closestWithHasDocument.apply(this, arguments);
      };
    }
  }
  function pseudoClassHasInnerQuery(query) {
    var current = '';
    var start = 0;
    var depth = 0;
    var escaped = false;
    var quoted = false;
    var quotedMark = false;
    var inHas = false;
    var bracketed = 0;
    for (var i = 0; i < query.length; i++) {
      var char = query[i];
      if (escaped) {
        current += char;
        escaped = false;
        continue;
      }
      if (quoted) {
        if (char === quotedMark) {
          quoted = false;
        }
        current += char;
        continue;
      }
      if (current.toLowerCase() === ':has(' && !inHas) {
        inHas = true;
        start = i;
        current = '';
      }
      switch (char) {
        case ':':
          if (!inHas) {
            current = '';
          }
          current += char;
          continue;
        case '(':
          if (inHas) {
            depth++;
          }
          current += char;
          continue;
        case ')':
          if (inHas) {
            if (depth === 0) {
              return {
                innerQuery: current,
                start: start,
                end: i - 1
              };
            }
            depth--;
          }
          current += char;
          continue;
        case '\\':
          current += char;
          escaped = true;
          continue;
        case '"':
        case "'":
          current += char;
          quoted = true;
          quotedMark = char;
          continue;
        case '[':
          current += char;
          bracketed++;
          continue;
        case "]":
          current += char;
          if (bracketed > 0) {
            bracketed--;
          }
          continue;
        default:
          current += char;
          continue;
      }
    }
    return false;
  }
  function replaceScopeWithAttr(query, attr) {
    var parts = [];
    var current = '';
    var escaped = false;
    var quoted = false;
    var quotedMark = false;
    var bracketed = 0;
    for (var i = 0; i < query.length; i++) {
      var char = query[i];
      if (escaped) {
        current += char;
        escaped = false;
        continue;
      }
      if (quoted) {
        if (char === quotedMark) {
          quoted = false;
        }
        current += char;
        continue;
      }
      if (current.toLowerCase() === ':scope' && !bracketed && /^[\[\.\:\\"\s|+>~#&,)]/.test(char || '')) {
        parts.push(current.slice(0, current.length - 6));
        parts.push('[' + attr + ']');
        current = '';
      }
      switch (char) {
        case ':':
          parts.push(current);
          current = '';
          current += char;
          continue;
        case '\\':
          current += char;
          escaped = true;
          continue;
        case '"':
        case "'":
          current += char;
          quoted = true;
          quotedMark = char;
          continue;
        case '[':
          current += char;
          bracketed++;
          continue;
        case "]":
          current += char;
          if (bracketed > 0) {
            bracketed--;
          }
          continue;
        default:
          current += char;
          continue;
      }
    }
    if (current.toLowerCase() === ':scope') {
      parts.push(current.slice(0, current.length - 6));
      parts.push('[' + attr + ']');
      current = '';
    }
    if (parts.length === 0) {
      return query;
    }
    return parts.join('') + current;
  }
  function charIsNestedMarkMirror(char, mark) {
    if (mark === '(' && char === ')') {
      return true;
    }
    if (mark === '[' && char === ']') {
      return true;
    }
    return false;
  }
  function splitSelector(query) {
    var selectors = [];
    var current = '';
    var escaped = false;
    var quoted = false;
    var quotedMark = false;
    var nestedMark = false;
    var nestedDepth = 0;
    for (var i = 0; i < query.length; i++) {
      var char = query[i];
      if (escaped) {
        current += char;
        escaped = false;
        continue;
      }
      switch (char) {
        case ',':
          if (quoted) {
            current += char;
            continue;
          }
          if (nestedDepth > 0) {
            current += char;
            continue;
          }
          selectors.push(current);
          current = '';
          continue;
        case '\\':
          current += char;
          escaped = true;
          continue;
        case '"':
        case "'":
          if (quoted && char === quotedMark) {
            current += char;
            quoted = false;
            continue;
          }
          current += char;
          quoted = true;
          quotedMark = char;
          continue;
        case '(':
        case ')':
        case '[':
        case ']':
          if (quoted) {
            current += char;
            continue;
          }
          if (charIsNestedMarkMirror(char, nestedMark)) {
            current += char;
            nestedDepth--;
            if (nestedDepth === 0) {
              nestedMark = false;
            }
            continue;
          }
          if (char === nestedMark) {
            current += char;
            nestedDepth++;
            continue;
          }
          current += char;
          nestedDepth++;
          nestedMark = char;
          continue;
        default:
          current += char;
          continue;
      }
    }
    selectors.push(current);
    return selectors;
  }
  function replaceAllWithTempAttr(query, nested, callback) {
    var inner = pseudoClassHasInnerQuery(query);
    if (!inner) {
      return query;
    }
    if (nested) {
      return false;
    }
    var innerQuery = inner.innerQuery;
    var attr = 'q-has' + (Math.floor(Math.random() * 9000000) + 1000000);
    var innerReplacement = '[' + attr + ']';
    var x = query;
    if (inner.innerQuery.toLowerCase().indexOf(':has(') > -1) {
      var innerParts = splitSelector(inner.innerQuery);
      var newInnerParts = [];
      for (var i = 0; i < innerParts.length; i++) {
        var innerPart = innerParts[i];
        var innerPartReplaced = replaceAllWithTempAttr(innerPart, true, function () {});
        if (!innerPartReplaced) {
          throw new Error("Nested :has() is not supported");
        } else {
          newInnerParts.push(innerPart);
        }
      }
      var _prefix = x.substring(0, inner.start - 5);
      var _suffix = x.substring(inner.end + 2);
      return _prefix + newInnerParts.join(', ') + _suffix;
    }
    var _prefix = x.substring(0, inner.start - 5);
    var _suffix = x.substring(inner.end + 2);
    x = _prefix + innerReplacement + _suffix;
    callback(innerQuery, attr);
    if (x.toLowerCase().indexOf(':has(') > -1) {
      var y = replaceAllWithTempAttr(x, false, callback);
      if (y) {
        return y;
      }
    }
    return x;
  }
  function walkNode(rootNode, callback) {
    if ('setAttribute' in rootNode && 'querySelector' in rootNode) {
      callback(rootNode);
    }
    if (rootNode.hasChildNodes()) {
      var nodes = rootNode.childNodes;
      for (var i = 0; i < nodes.length; ++i) {
        walkNode(nodes[i], callback);
      }
    }
  }
  function polyfill(qsa) {
    return function (selectors) {
      if (!selectors) {
        return qsa.apply(this, arguments);
      }
      var selectorsString = String(selectors);
      if (!selectorsString || selectorsString.toLowerCase().indexOf(':has(') === -1 || !pseudoClassHasInnerQuery(selectorsString)) {
        return qsa.apply(this, arguments);
      }
      var rootNode;
      if ('getRootNode' in this) {
        rootNode = this.getRootNode();
      } else {
        var r = this;
        while (r) {
          rootNode = r;
          r = r.parentNode;
        }
      }
      var _focus = this;
      if (_focus === global.document) {
        _focus = global.document.documentElement;
      }
      var scopeAttr = 'q-has-scope' + (Math.floor(Math.random() * 9000000) + 1000000);
      _focus.setAttribute(scopeAttr, '');
      try {
        selectorsString = replaceScopeWithAttr(selectorsString, scopeAttr);
        var attrs = [scopeAttr];
        var newQuery = replaceAllWithTempAttr(selectorsString, false, function (inner, attr) {
          attrs.push(attr);
          var selectorParts = splitSelector(inner);
          for (var x = 0; x < selectorParts.length; x++) {
            var selectorPart = selectorParts[x].trim();
            var absoluteSelectorPart = selectorPart;
            if (selectorPart[0] === '>' || selectorPart[0] === '+' || selectorPart[0] === '~') {
              absoluteSelectorPart = selectorPart.slice(1).trim();
            } else {
              absoluteSelectorPart = ':scope ' + selectorPart;
            }
            walkNode(rootNode, function (node) {
              if (!node.querySelector(absoluteSelectorPart)) {
                return;
              }
              switch (selectorPart[0]) {
                case '~':
                case '+':
                  {
                    var siblings = node.childNodes;
                    for (var i = 0; i < siblings.length; i++) {
                      var sibling = siblings[i];
                      if (!('setAttribute' in sibling)) {
                        continue;
                      }
                      var idAttr = 'q-has-id' + (Math.floor(Math.random() * 9000000) + 1000000);
                      sibling.setAttribute(idAttr, '');
                      if (node.querySelector(':scope [' + idAttr + ']' + ' ' + selectorPart)) {
                        sibling.setAttribute(attr, '');
                      }
                      sibling.removeAttribute(idAttr);
                    }
                  }
                  break;
                case '>':
                  {
                    var idAttr = 'q-has-id' + (Math.floor(Math.random() * 9000000) + 1000000);
                    node.setAttribute(idAttr, '');
                    if (node.querySelector(':scope[' + idAttr + ']' + ' ' + selectorPart)) {
                      node.setAttribute(attr, '');
                    }
                    node.removeAttribute(idAttr);
                  }
                  break;
                default:
                  node.setAttribute(attr, '');
                  break;
              }
            });
          }
        });
        arguments[0] = newQuery;
        var elementOrNodeList = qsa.apply(this, arguments);
        _focus.removeAttribute(scopeAttr);
        if (attrs.length > 0) {
          var attrsForQuery = [];
          for (var j = 0; j < attrs.length; j++) {
            attrsForQuery.push('[' + attrs[j] + ']');
          }
          var elements = global.document.querySelectorAll(attrsForQuery.join(','));
          for (var k = 0; k < elements.length; k++) {
            var element = elements[k];
            for (var l = 0; l < attrs.length; l++) {
              element.removeAttribute(attrs[l]);
            }
          }
        }
        return elementOrNodeList;
      } catch (err) {
        _focus.removeAttribute(scopeAttr);
        if (attrs.length > 0) {
          var attrsForQuery = [];
          for (var j = 0; j < attrs.length; j++) {
            attrsForQuery.push('[' + attrs[j] + ']');
          }
          var elements = global.document.querySelectorAll(attrsForQuery.join(','));
          for (var k = 0; k < elements.length; k++) {
            var element = elements[k];
            for (var l = 0; l < attrs.length; l++) {
              element.removeAttribute(attrs[l]);
            }
          }
        }
        var errorMessage = '';
        try {
          qsa.apply(this, [':core-web-does-not-exist']);
        } catch (dummyError) {
          errorMessage = dummyError.message;
          if (errorMessage) {
            errorMessage = errorMessage.replace(':core-web-does-not-exist', selectorsString);
          }
        }
        if (!errorMessage) {
          errorMessage = "Failed to execute 'querySelector' on 'Document': '" + selectorsString + "' is not a valid selector.";
        }
        try {
          throw new DOMException(errorMessage);
        } catch (_) {
          throw new Error(errorMessage);
        }
      }
    };
  }
})(self);
;// ./node_modules/core-js/modules/es.array.from.js
es_array_from_namespaceFn();

;// ./node_modules/core-js/modules/es.array.sort.js
es_array_sort_namespaceFn();

;// ./specifications/w3c/selectors/4.5.Relational-Pseudo-Class/test.pure.js








(function (cb) {
  var assert = {
    test: function (message, callback) {
      callback();
    },
    step: function (message) {},
    equal: function (a, b) {
      if (Array.isArray(a) && Array.isArray(b)) {
        if (a.length !== b.length) {
          throw new Error('Arrays are not equal');
        }
        for (var i = 0; i < a.length; i++) {
          assert.equal(a[i], b[i]);
        }
        return;
      }
      if (a !== b) {
        throw new Error('Expected A to equal to B');
      }
    },
    ok: function (a) {
      if (!!a) {
        return;
      }
      throw new Error('Expected something truthy for A');
    },
    skip: function () {},
    throws: function (a) {
      var didThrow = false;
      try {
        a();
      } catch (_) {
        didThrow = true;
      }
      if (!didThrow) {
        throw new Error('Expected test to throw');
      }
    }
  };
  function formatElements(elements) {
    var ids = [];
    for (var i = 0; i < elements.length; i++) {
      ids.push(elements[i].id);
    }
    return ids.sort().join(',');
  }
  function testSelectorAllFromMain(assert, selector, expected) {
    assert.step(selector + ' matches expected elements from #main');
    var actual = Array.from(document.getElementById("main").querySelectorAll(selector));
    assert.equal(formatElements(actual), formatElements(expected));
  }
  function testSelectorAllFromScope(assert, scope, selector, expected) {
    assert.step(selector + ' matches expected elements from scope ' + scope.id || scope.tagName);
    var actual = Array.from(scope.querySelectorAll(selector));
    assert.equal(formatElements(actual), formatElements(expected));
  }
  function testSelector(assert, selector, expected) {
    assert.step(selector + ' matches expected element');
    assert.equal(document.getElementById("main").querySelector(selector).id, expected.id);
  }
  function testClosest(assert, node, selector, expected) {
    assert.step('closest(' + selector + ') returns expected element');
    assert.equal(node.closest(selector), expected);
  }
  function testMatches(assert, node, selector, expected) {
    assert.step(selector + ' matches expectedly');
    assert.equal(node.matches(selector), expected);
  }
  function compareSelectorAll(assert, scope, selector1, selector2) {
    var result1 = Array.from(scope.querySelectorAll(selector1));
    var result2 = Array.from(scope.querySelectorAll(selector2));
    assert.step(selector1 + ' and ' + selector2 + ' returns same elements on ' + scope.id);
    assert.equal(formatElements(result1), formatElements(result2));
  }
  var supportsIsQueries = false;
  try {
    document.body.querySelector(":is(div)");
    supportsIsQueries = true;
  } catch (_) {}
  assert.test("is valid selector", function () {
    assert.ok(document.body.querySelector(":has(*)"));
  });
  assert.test("accepts broken selector lists", function () {
    assert.skip(function () {
      document.body.querySelector(":has(*, :does-not-exist)");
    });
  });
  assert.test(":has basic", function () {
    var fixture = document.getElementById("the-fixture");
    fixture.innerHTML = '<main id="main"><div id="a" class="ancestor"><div id="b" class="parent ancestor"><div id="c" class="sibling descendant"><div id="d" class="descendant"></div></div><div id="e" class="target descendant"></div></div><div id="f" class="parent ancestor"><div id="g" class="target descendant"></div></div><div id="h" class="parent ancestor"><div id="i" class="target descendant"></div><div id="j" class="sibling descendant"><div id="k" class="descendant"></div></div></div></div></main>';
    var a = document.getElementById("a");
    var b = document.getElementById("b");
    var c = document.getElementById("c");
    var e = document.getElementById("e");
    var f = document.getElementById("f");
    var g = document.getElementById("g");
    var h = document.getElementById("h");
    var i = document.getElementById("i");
    var j = document.getElementById("j");
    var k = document.getElementById("k");
    testSelectorAllFromMain(assert, ":has(#a)", []);
    testSelectorAllFromMain(assert, ":has(.ancestor)", [a]);
    testSelectorAllFromMain(assert, ":has(.target)", [a, b, f, h]);
    testSelectorAllFromMain(assert, ":has(.descendant)", [a, b, c, f, h, j]);
    testSelectorAllFromMain(assert, ".parent:has(.target)", [b, f, h]);
    testSelectorAllFromMain(assert, ":has(.sibling ~ .target)", [a, b]);
    testSelectorAllFromMain(assert, ".parent:has(.sibling ~ .target)", [b]);
    if (supportsIsQueries) {
      testSelectorAllFromMain(assert, ":has(:is(.target ~ .sibling .descendant))", [a, h, j]);
      testSelectorAllFromMain(assert, ".parent:has(:is(.target ~ .sibling .descendant))", [h]);
    } else {
      assert.step(":has(:is(.target ~ .sibling .descendant)) matches expected elements from #main");
      assert.step(".parent:has(:is(.target ~ .sibling .descendant)) matches expected elements from #main");
    }
    testSelectorAllFromMain(assert, ".sibling:has(.descendant) ~ .target", [e]);
    testSelectorAllFromMain(assert, ":has(> .parent)", [a]);
    testSelectorAllFromMain(assert, ":has(> .target)", [b, f, h]);
    testSelectorAllFromMain(assert, ":has(> .parent, > .target)", [a, b, f, h]);
    testSelectorAllFromMain(assert, ":has(+ #h)", [f]);
    testSelectorAllFromMain(assert, ".parent:has(~ #h)", [b, f]);
    testSelector(assert, ".sibling:has(.descendant)", c);
    testClosest(assert, k, ".ancestor:has(.descendant)", h);
    testMatches(assert, h, ":has(.target ~ .sibling .descendant)", true);
  });
  assert.test(":has argument with explicit scope", function () {
    var fixture = document.getElementById("the-fixture");
    fixture.innerHTML = '<main><div id=d01 class="a"><div id=scope1 class="b"><div id=d02 class="c"><div id=d03 class="c"><div id=d04 class="d"></div></div></div><div id=d05 class="e"></div></div></div><div id=d06><div id=scope2 class="b"><div id=d07 class="c"><div id=d08 class="c"><div id=d09></div></div></div></div></div></div>';
    var scope1 = document.getElementById("scope1");
    var scope2 = document.getElementById("scope2");
    var d02 = document.getElementById("d02");
    var d03 = document.getElementById("d03");
    testSelectorAllFromScope(assert, scope1, ":has(:scope)", []);
    testSelectorAllFromScope(assert, scope1, ":has(:scope .c)", []);
    testSelectorAllFromScope(assert, scope1, ":has(.a :scope)", []);
    testSelectorAllFromScope(assert, scope1, ".a:has(:scope) .c", [d02, d03]);
    testSelectorAllFromScope(assert, scope2, ".a:has(:scope) .c", []);
    if (supportsIsQueries) {
      compareSelectorAll(assert, scope1, ".a:has(:scope) .c", ":is(.a :scope .c)");
      compareSelectorAll(assert, scope2, ".a:has(:scope) .c", ":is(.a :scope .c)");
      testSelectorAllFromScope(assert, scope1, ".c:has(:is(:scope .d))", [d02, d03]);
      compareSelectorAll(assert, scope1, ".c:has(:is(:scope .d))", ":scope .c:has(.d)");
      compareSelectorAll(assert, scope1, ".c:has(:is(:scope .d))", ".c:has(.d)");
      testSelectorAllFromScope(assert, scope2, ".c:has(:is(:scope .d))", []);
      compareSelectorAll(assert, scope2, ".c:has(:is(:scope .d))", ":scope .c:has(.d)");
      compareSelectorAll(assert, scope2, ".c:has(:is(:scope .d))", ".c:has(.d)");
    }
  });
  assert.test(":has matches to uninserted elements", function () {
    var subject = document.createElement("subject");
    subject.innerHTML = "<child></child>";
    testMatches(assert, subject, ":has(child)", true);
    testMatches(assert, subject, ":has(> child)", true);
    subject.innerHTML = "<child><descendant></descendant></child>";
    testMatches(assert, subject, ":has(descendant)", true);
    testMatches(assert, subject, ":has(> descendant)", false);
    subject.innerHTML = "<child></child><direct_sibling></direct_sibling><indirect_sibling></indirect_sibling>";
    testMatches(assert, subject.firstChild, ":has(~ direct_sibling)", true);
    testMatches(assert, subject.firstChild, ":has(+ direct_sibling)", true);
    testMatches(assert, subject.firstChild, ":has(~ indirect_sibling)", true);
    testMatches(assert, subject.firstChild, ":has(+ indirect_sibling)", false);
    testMatches(assert, subject, ":has(*)", true);
    testMatches(assert, subject, ":has(> *)", true);
    testMatches(assert, subject, ":has(~ *)", false);
    testMatches(assert, subject, ":has(+ *)", false);
  });
  assert.test(":has relative argument (a)", function () {
    var fixture = document.getElementById("the-fixture");
    fixture.innerHTML = '<main id=main><div id=d01><div id=d02 class="x"><div id=d03 class="a"></div><div id=d04></div><div id=d05 class="b"></div></div><div id=d06 class="x"><div id=d07 class="x"><div id=d08 class="a"></div></div></div><div id=d09 class="x"><div id=d10 class="a"><div id=d11 class="b"></div></div></div><div id=d12 class="x"><div id=d13 class="a"><div id=d14><div id=d15 class="b"></div></div></div><div id=d16 class="b"></div></div></div><div id=d17><div id=d18 class="x"></div><div id=d19 class="x"></div><div id=d20 class="a"></div><div id=d21 class="x"></div><div id=d22 class="a"><div id=d23 class="b"></div></div><div id=d24 class="x"></div><div id=d25 class="a"><div id=d26><div id=d27 class="b"></div></div></div><div id=d28 class="x"></div><div id=d29 class="a"></div><div id=d30 class="b"><div id=d31 class="c"></div></div><div id=d32 class="x"></div><div id=d33 class="a"></div><div id=d34 class="b"><div id=d35><div id=d36 class="c"></div></div></div><div id=d37 class="x"></div><div id=d38 class="a"></div><div id=d39 class="b"></div><div id=d40 class="x"></div><div id=d41 class="a"></div><div id=d42></div><div id=d43 class="b"><div id=d44 class="x"><div id=d45 class="c"></div></div></div><div id=d46 class="x"></div><div id=d47 class="a"></div></div><div id="extra-d01"><div id=d48 class="x"><div id=d49 class="x"><div id=d50 class="x d"><div id=d51 class="x d"><div id=d52 class="x"><div id=d53 class="x e"><div id=d54 class="f"></div></div></div></div></div></div></div><div id=d55 class="x"></div><div id=d56 class="x d"></div><div id=d57 class="x d"></div><div id=d58 class="x"></div><div id=d59 class="x e"></div><div id=d60 class="f"></div></div><div id="extra-d02"><div id=d61 class="x"></div><div id=d62 class="x y"></div><div id=d63 class="x y"><div id=d64 class="y g"><div id=d65 class="y"><div id=d66 class="y h"><div id=d67 class="i"></div></div></div></div></div><div id=d68 class="x y"><div id=d69 class="x"></div><div id=d70 class="x"></div><div id=d71 class="x y"><div id=d72 class="y g"><div id=d73 class="y"><div id=d74 class="y h"><div id=d75 class="i"></div></div></div></div></div><div id=d76 class="x"></div><div id=d77 class="j"><div id=d78><div id=d79></div></div></div></div><div id=d80 class="j"></div></div></main>';
    var d02 = document.getElementById("d02");
    var d06 = document.getElementById("d06");
    var d07 = document.getElementById("d07");
    var d09 = document.getElementById("d09");
    var d12 = document.getElementById("d12");
    var d18 = document.getElementById("d18");
    var d19 = document.getElementById("d19");
    var d21 = document.getElementById("d21");
    var d24 = document.getElementById("d24");
    var d28 = document.getElementById("d28");
    var d32 = document.getElementById("d32");
    var d37 = document.getElementById("d37");
    var d40 = document.getElementById("d40");
    var d46 = document.getElementById("d46");
    var d48 = document.getElementById("d48");
    var d49 = document.getElementById("d49");
    var d50 = document.getElementById("d50");
    var d51 = document.getElementById("d51");
    var d52 = document.getElementById("d52");
    var d54 = document.getElementById("d54");
    var d55 = document.getElementById("d55");
    var d56 = document.getElementById("d56");
    var d57 = document.getElementById("d57");
    var d58 = document.getElementById("d58");
    var d60 = document.getElementById("d60");
    var d61 = document.getElementById("d61");
    var d62 = document.getElementById("d62");
    var d63 = document.getElementById("d63");
    var d67 = document.getElementById("d67");
    var d68 = document.getElementById("d68");
    var d69 = document.getElementById("d69");
    var d70 = document.getElementById("d70");
    var d71 = document.getElementById("d71");
    var d75 = document.getElementById("d75");
    var d77 = document.getElementById("d77");
    var d80 = document.getElementById("d80");
    testSelectorAllFromMain(assert, ".x:has(.a)", [d02, d06, d07, d09, d12]);
    testSelectorAllFromMain(assert, ".x:has(.a > .b)", [d09]);
    testSelectorAllFromMain(assert, ".x:has(.a .b)", [d09, d12]);
    testSelectorAllFromMain(assert, ".x:has(.a + .b)", [d12]);
    testSelectorAllFromMain(assert, ".x:has(.a ~ .b)", [d02, d12]);
    testSelectorAllFromMain(assert, ".x:has(> .a)", [d02, d07, d09, d12]);
    testSelectorAllFromMain(assert, ".x:has(> .a > .b)", [d09]);
    testSelectorAllFromMain(assert, ".x:has(> .a .b)", [d09, d12]);
    testSelectorAllFromMain(assert, ".x:has(> .a + .b)", [d12]);
    testSelectorAllFromMain(assert, ".x:has(> .a ~ .b)", [d02, d12]);
    testSelectorAllFromMain(assert, ".x:has(+ .a)", [d19, d21, d24, d28, d32, d37, d40, d46]);
    testSelectorAllFromMain(assert, ".x:has(+ .a > .b)", [d21]);
    testSelectorAllFromMain(assert, ".x:has(+ .a .b)", [d21, d24]);
    testSelectorAllFromMain(assert, ".x:has(+ .a + .b)", [d28, d32, d37]);
    testSelectorAllFromMain(assert, ".x:has(+ .a ~ .b)", [d19, d21, d24, d28, d32, d37, d40]);
    testSelectorAllFromMain(assert, ".x:has(~ .a)", [d18, d19, d21, d24, d28, d32, d37, d40, d46]);
    testSelectorAllFromMain(assert, ".x:has(~ .a > .b)", [d18, d19, d21]);
    testSelectorAllFromMain(assert, ".x:has(~ .a .b)", [d18, d19, d21, d24]);
    testSelectorAllFromMain(assert, ".x:has(~ .a + .b)", [d18, d19, d21, d24, d28, d32, d37]);
    testSelectorAllFromMain(assert, ".x:has(~ .a + .b > .c)", [d18, d19, d21, d24, d28]);
    testSelectorAllFromMain(assert, ".x:has(~ .a + .b .c)", [d18, d19, d21, d24, d28, d32]);
    testSelectorAllFromMain(assert, ".x:has(.d .e)", [d48, d49, d50]);
    testSelectorAllFromMain(assert, ".x:has(.d .e) .f", [d54]);
    testSelectorAllFromMain(assert, ".x:has(> .d)", [d49, d50]);
    testSelectorAllFromMain(assert, ".x:has(> .d) .f", [d54]);
    testSelectorAllFromMain(assert, ".x:has(~ .d ~ .e)", [d48, d55, d56]);
    testSelectorAllFromMain(assert, ".x:has(~ .d ~ .e) ~ .f", [d60]);
    testSelectorAllFromMain(assert, ".x:has(+ .d ~ .e)", [d55, d56]);
    testSelectorAllFromMain(assert, ".x:has(+ .d ~ .e) ~ .f", [d60]);
    testSelectorAllFromMain(assert, ".y:has(> .g .h)", [d63, d71]);
    testSelectorAllFromMain(assert, ".y:has(.g .h)", [d63, d68, d71]);
    testSelectorAllFromMain(assert, ".y:has(> .g .h) .i", [d67, d75]);
    testSelectorAllFromMain(assert, ".y:has(.g .h) .i", [d67, d75]);
    testSelectorAllFromMain(assert, ".d .x:has(.e)", [d51, d52]);
    testSelectorAllFromMain(assert, ".d ~ .x:has(~ .e)", [d57, d58]);
  });
  assert.test(":has relative argument (b)", function () {
    var fixture = document.getElementById("the-fixture");
    fixture.innerHTML = '<main id=main><div id=d01><div id=d02 class="x"><div id=d03 class="a"></div><div id=d04></div><div id=d05 class="b"></div></div><div id=d06 class="x"><div id=d07 class="x"><div id=d08 class="a"></div></div></div><div id=d09 class="x"><div id=d10 class="a"><div id=d11 class="b"></div></div></div><div id=d12 class="x"><div id=d13 class="a"><div id=d14><div id=d15 class="b"></div></div></div><div id=d16 class="b"></div></div></div><div id=d17><div id=d18 class="x"></div><div id=d19 class="x"></div><div id=d20 class="a"></div><div id=d21 class="x"></div><div id=d22 class="a"><div id=d23 class="b"></div></div><div id=d24 class="x"></div><div id=d25 class="a"><div id=d26><div id=d27 class="b"></div></div></div><div id=d28 class="x"></div><div id=d29 class="a"></div><div id=d30 class="b"><div id=d31 class="c"></div></div><div id=d32 class="x"></div><div id=d33 class="a"></div><div id=d34 class="b"><div id=d35><div id=d36 class="c"></div></div></div><div id=d37 class="x"></div><div id=d38 class="a"></div><div id=d39 class="b"></div><div id=d40 class="x"></div><div id=d41 class="a"></div><div id=d42></div><div id=d43 class="b"><div id=d44 class="x"><div id=d45 class="c"></div></div></div><div id=d46 class="x"></div><div id=d47 class="a"></div></div><div id="extra-d01"><div id=d48 class="x"><div id=d49 class="x"><div id=d50 class="x d"><div id=d51 class="x d"><div id=d52 class="x"><div id=d53 class="x e"><div id=d54 class="f"></div></div></div></div></div></div></div><div id=d55 class="x"></div><div id=d56 class="x d"></div><div id=d57 class="x d"></div><div id=d58 class="x"></div><div id=d59 class="x e"></div><div id=d60 class="f"></div></div><div id="extra-d02"><div id=d61 class="x"></div><div id=d62 class="x y"></div><div id=d63 class="x y"><div id=d64 class="y g"><div id=d65 class="y"><div id=d66 class="y h"><div id=d67 class="i"></div></div></div></div></div><div id=d68 class="x y"><div id=d69 class="x"></div><div id=d70 class="x"></div><div id=d71 class="x y"><div id=d72 class="y g"><div id=d73 class="y"><div id=d74 class="y h"><div id=d75 class="i"></div></div></div></div></div><div id=d76 class="x"></div><div id=d77 class="j"><div id=d78><div id=d79></div></div></div></div><div id=d80 class="j"></div></div></main>';
    var d01 = document.getElementById("d01");
    var d02 = document.getElementById("d02");
    var d06 = document.getElementById("d06");
    var d07 = document.getElementById("d07");
    var d09 = document.getElementById("d09");
    var d12 = document.getElementById("d12");
    var d17 = document.getElementById("d17");
    var d18 = document.getElementById("d18");
    var d19 = document.getElementById("d19");
    var d20 = document.getElementById("d20");
    var d21 = document.getElementById("d21");
    var d22 = document.getElementById("d22");
    var d24 = document.getElementById("d24");
    var d25 = document.getElementById("d25");
    var d28 = document.getElementById("d28");
    var d29 = document.getElementById("d29");
    var d30 = document.getElementById("d30");
    var d32 = document.getElementById("d32");
    var d33 = document.getElementById("d33");
    var d34 = document.getElementById("d34");
    var d37 = document.getElementById("d37");
    var d38 = document.getElementById("d38");
    var d39 = document.getElementById("d39");
    var d40 = document.getElementById("d40");
    var d41 = document.getElementById("d41");
    var d42 = document.getElementById("d42");
    var d43 = document.getElementById("d43");
    var d46 = document.getElementById("d46");
    var d48 = document.getElementById("d48");
    var d49 = document.getElementById("d49");
    var d50 = document.getElementById("d50");
    var d51 = document.getElementById("d51");
    var d52 = document.getElementById("d52");
    var d54 = document.getElementById("d54");
    var d55 = document.getElementById("d55");
    var d56 = document.getElementById("d56");
    var d57 = document.getElementById("d57");
    var d58 = document.getElementById("d58");
    var d60 = document.getElementById("d60");
    var d61 = document.getElementById("d61");
    var d62 = document.getElementById("d62");
    var d63 = document.getElementById("d63");
    var d67 = document.getElementById("d67");
    var d68 = document.getElementById("d68");
    var d69 = document.getElementById("d69");
    var d70 = document.getElementById("d70");
    var d71 = document.getElementById("d71");
    var d75 = document.getElementById("d75");
    var d77 = document.getElementById("d77");
    var d80 = document.getElementById("d80");
    var extraD01 = document.getElementById("extra-d01");
    var extraD02 = document.getElementById("extra-d02");
    testSelectorAllFromMain(assert, ":has(.a)", [d01, d02, d06, d07, d09, d12, d17]);
    testSelectorAllFromMain(assert, ":has(.a > .b)", [d01, d09, d17]);
    testSelectorAllFromMain(assert, ":has(.a .b)", [d01, d09, d12, d17]);
    testSelectorAllFromMain(assert, ":has(.a + .b)", [d01, d12, d17]);
    testSelectorAllFromMain(assert, ":has(.a ~ .b)", [d01, d02, d12, d17]);
    testSelectorAllFromMain(assert, ":has(> .a)", [d02, d07, d09, d12, d17]);
    testSelectorAllFromMain(assert, ":has(> .a > .b)", [d09, d17]);
    testSelectorAllFromMain(assert, ":has(> .a .b)", [d09, d12, d17]);
    testSelectorAllFromMain(assert, ":has(> .a + .b)", [d12, d17]);
    testSelectorAllFromMain(assert, ":has(> .a ~ .b)", [d02, d12, d17]);
    testSelectorAllFromScope(assert, document.body, ":has(> .a)", [d02, d07, d09, d12, d17]);
    testSelectorAllFromScope(assert, document.body, ":has(> .a > .b)", [d09, d17]);
    testSelectorAllFromScope(assert, document.body, ":has(> .a .b)", [d09, d12, d17]);
    testSelectorAllFromScope(assert, document.body, ":has(> .a + .b)", [d12, d17]);
    testSelectorAllFromScope(assert, document.body, ":has(> .a ~ .b)", [d02, d12, d17]);
    testSelectorAllFromScope(assert, document.getElementById("d01"), ":has(> .a)", [d02, d07, d09, d12]);
    testSelectorAllFromScope(assert, document.getElementById("d01"), ":has(> .a > .b)", [d09]);
    testSelectorAllFromScope(assert, document.getElementById("d01"), ":has(> .a .b)", [d09, d12]);
    testSelectorAllFromScope(assert, document.getElementById("d01"), ":has(> .a + .b)", [d12]);
    testSelectorAllFromScope(assert, document.getElementById("d01"), ":has(> .a ~ .b)", [d02, d12]);
    testSelectorAllFromScope(assert, document.getElementById("d12"), ":has(> .a)", []);
    testSelectorAllFromScope(assert, document.getElementById("d12"), ":has(> .a > .b)", []);
    testSelectorAllFromScope(assert, document.getElementById("d12"), ":has(> .a .b)", []);
    testSelectorAllFromScope(assert, document.getElementById("d12"), ":has(> .a + .b)", []);
    testSelectorAllFromScope(assert, document.getElementById("d12"), ":has(> .a ~ .b)", []);
    testSelectorAllFromScope(assert, document.getElementById("d17"), ":has(> .a)", []);
    testSelectorAllFromScope(assert, document.getElementById("d17"), ":has(> .a > .b)", []);
    testSelectorAllFromScope(assert, document.getElementById("d17"), ":has(> .a .b)", []);
    testSelectorAllFromScope(assert, document.getElementById("d17"), ":has(> .a + .b)", []);
    testSelectorAllFromScope(assert, document.getElementById("d17"), ":has(> .a ~ .b)", []);
    testSelectorAllFromMain(assert, ":has(+ .a)", [d19, d21, d24, d28, d32, d37, d40, d46]);
    testSelectorAllFromMain(assert, ":has(+ .a > .b)", [d21]);
    testSelectorAllFromMain(assert, ":has(+ .a .b)", [d21, d24]);
    testSelectorAllFromMain(assert, ":has(+ .a + .b)", [d28, d32, d37]);
    testSelectorAllFromMain(assert, ":has(+ .a ~ .b)", [d19, d21, d24, d28, d32, d37, d40]);
    testSelectorAllFromMain(assert, ":has(~ .a)", [d18, d19, d20, d21, d22, d24, d25, d28, d29, d30, d32, d33, d34, d37, d38, d39, d40, d41, d42, d43, d46]);
    testSelectorAllFromMain(assert, ":has(~ .a > .b)", [d18, d19, d20, d21]);
    testSelectorAllFromMain(assert, ":has(~ .a .b)", [d18, d19, d20, d21, d22, d24]);
    testSelectorAllFromMain(assert, ":has(~ .a + .b)", [d18, d19, d20, d21, d22, d24, d25, d28, d29, d30, d32, d33, d34, d37]);
    testSelectorAllFromMain(assert, ":has(~ .a + .b > .c)", [d18, d19, d20, d21, d22, d24, d25, d28]);
    testSelectorAllFromMain(assert, ":has(~ .a + .b .c)", [d18, d19, d20, d21, d22, d24, d25, d28, d29, d30, d32]);
    testSelectorAllFromMain(assert, ":has(.d .e)", [extraD01, d48, d49, d50]);
    testSelectorAllFromMain(assert, ":has(.d .e) .f", [d54, d60]);
    testSelectorAllFromMain(assert, ":has(> .d)", [extraD01, d49, d50]);
    testSelectorAllFromMain(assert, ":has(> .d) .f", [d54, d60]);
    testSelectorAllFromMain(assert, ":has(~ .d ~ .e)", [d48, d55, d56]);
    testSelectorAllFromMain(assert, ":has(~ .d ~ .e) ~ .f", [d60]);
    testSelectorAllFromMain(assert, ":has(+ .d ~ .e)", [d55, d56]);
    testSelectorAllFromMain(assert, ":has(+ .d ~ .e) ~ .f", [d60]);
    testSelectorAllFromMain(assert, ":has(> .g .h)", [d63, d71]);
    testSelectorAllFromMain(assert, ":has(.g .h)", [extraD02, d63, d68, d71]);
    testSelectorAllFromMain(assert, ":has(> .g .h) .i", [d67, d75]);
    testSelectorAllFromMain(assert, ":has(.g .h) .i", [d67, d75]);
    testSelectorAllFromMain(assert, ".d :has(.e)", [d51, d52]);
    testSelectorAllFromMain(assert, ".d ~ :has(~ .e)", [d57, d58]);
  });
  cb(true);
})(callback);
/******/ })()
;