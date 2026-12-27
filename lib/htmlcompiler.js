/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "../node_modules/cssom/build/CSSOM.js"
/*!********************************************!*\
  !*** ../node_modules/cssom/build/CSSOM.js ***!
  \********************************************/
(module) {

(function(root) {
	'use strict';

	var exports;
	if ( true && typeof(module.exports) !== 'undefined') {
	    exports = module.exports;
	} else {
	    exports = {};
	    if (root.CSSOM) {
	        return;
	    }
			root.CSSOM = exports;
	}
	var CSSOM = exports;
//.CommonJS
var CSSOM = CSSOM||{};
///CommonJS


/**
 * @constructor
 * @see http://www.w3.org/TR/DOM-Level-2-Style/css.html#CSS-CSSStyleDeclaration
 */
CSSOM.CSSStyleDeclaration = function CSSStyleDeclaration(){
	this.length = 0;
	this.parentRule = null;

	// NON-STANDARD
	this._importants = {};
};


CSSOM.CSSStyleDeclaration.prototype = {

	constructor: CSSOM.CSSStyleDeclaration,

	/**
	 *
	 * @param {string} name
	 * @see http://www.w3.org/TR/DOM-Level-2-Style/css.html#CSS-CSSStyleDeclaration-getPropertyValue
	 * @return {string} the value of the property if it has been explicitly set for this declaration block.
	 * Returns the empty string if the property has not been set.
	 */
	getPropertyValue: function(name) {
		return this[name] || "";
	},

	/**
	 *
	 * @param {string} name
	 * @param {string} value
	 * @param {string} [priority=null] "important" or null
	 * @see http://www.w3.org/TR/DOM-Level-2-Style/css.html#CSS-CSSStyleDeclaration-setProperty
	 */
	setProperty: function(name, value, priority) {
		if (this[name]) {
			// Property already exist. Overwrite it.
			var index = Array.prototype.indexOf.call(this, name);
			if (index < 0) {
				this[this.length] = name;
				this.length++;
			}
		} else {
			// New property.
			this[this.length] = name;
			this.length++;
		}
		this[name] = value + "";
		this._importants[name] = priority;
	},

	/**
	 *
	 * @param {string} name
	 * @see http://www.w3.org/TR/DOM-Level-2-Style/css.html#CSS-CSSStyleDeclaration-removeProperty
	 * @return {string} the value of the property if it has been explicitly set for this declaration block.
	 * Returns the empty string if the property has not been set or the property name does not correspond to a known CSS property.
	 */
	removeProperty: function(name) {
		if (!(name in this)) {
			return "";
		}
		var index = Array.prototype.indexOf.call(this, name);
		if (index < 0) {
			return "";
		}
		var prevValue = this[name];
		this[name] = "";

		// That's what WebKit and Opera do
		Array.prototype.splice.call(this, index, 1);

		// That's what Firefox does
		//this[index] = ""

		return prevValue;
	},

	getPropertyCSSValue: function() {
		//FIXME
	},

	/**
	 *
	 * @param {String} name
	 */
	getPropertyPriority: function(name) {
		return this._importants[name] || "";
	},


	/**
	 *   element.style.overflow = "auto"
	 *   element.style.getPropertyShorthand("overflow-x")
	 *   -> "overflow"
	 */
	getPropertyShorthand: function() {
		//FIXME
	},

	isPropertyImplicit: function() {
		//FIXME
	},

	// Doesn't work in IE < 9
	get cssText(){
		var properties = [];
		for (var i=0, length=this.length; i < length; ++i) {
			var name = this[i];
			var value = this.getPropertyValue(name);
			var priority = this.getPropertyPriority(name);
			if (priority) {
				priority = " !" + priority;
			}
			properties[i] = name + ": " + value + priority + ";";
		}
		return properties.join(" ");
	},

	set cssText(text){
		var i, name;
		for (i = this.length; i--;) {
			name = this[i];
			this[name] = "";
		}
		Array.prototype.splice.call(this, 0, this.length);
		this._importants = {};

		var dummyRule = CSSOM.parse('#bogus{' + text + '}').cssRules[0].style;
		var length = dummyRule.length;
		for (i = 0; i < length; ++i) {
			name = dummyRule[i];
			this.setProperty(dummyRule[i], dummyRule.getPropertyValue(name), dummyRule.getPropertyPriority(name));
		}
	}
};

//.CommonJS
exports.CSSStyleDeclaration = CSSOM.CSSStyleDeclaration;
//.CommonJS
var CSSOM = CSSOM||{};
///CommonJS


/**
 * @constructor
 * @see http://dev.w3.org/csswg/cssom/#the-cssrule-interface
 * @see http://www.w3.org/TR/DOM-Level-2-Style/css.html#CSS-CSSRule
 */
CSSOM.CSSRule = function CSSRule() {
	this.parentRule = null;
	this.parentStyleSheet = null;
};

CSSOM.CSSRule.UNKNOWN_RULE = 0;                 // obsolete
CSSOM.CSSRule.STYLE_RULE = 1;
CSSOM.CSSRule.CHARSET_RULE = 2;                 // obsolete
CSSOM.CSSRule.IMPORT_RULE = 3;
CSSOM.CSSRule.MEDIA_RULE = 4;
CSSOM.CSSRule.FONT_FACE_RULE = 5;
CSSOM.CSSRule.PAGE_RULE = 6;
CSSOM.CSSRule.KEYFRAMES_RULE = 7;
CSSOM.CSSRule.KEYFRAME_RULE = 8;
CSSOM.CSSRule.MARGIN_RULE = 9;
CSSOM.CSSRule.NAMESPACE_RULE = 10;
CSSOM.CSSRule.COUNTER_STYLE_RULE = 11;
CSSOM.CSSRule.SUPPORTS_RULE = 12;
CSSOM.CSSRule.DOCUMENT_RULE = 13;
CSSOM.CSSRule.FONT_FEATURE_VALUES_RULE = 14;
CSSOM.CSSRule.VIEWPORT_RULE = 15;
CSSOM.CSSRule.REGION_STYLE_RULE = 16;


CSSOM.CSSRule.prototype = {
	constructor: CSSOM.CSSRule
	//FIXME
};


//.CommonJS
exports.CSSRule = CSSOM.CSSRule;
///CommonJS
//.CommonJS
var CSSOM = CSSOM||{};
///CommonJS


/**
 * @constructor
 * @see http://dev.w3.org/csswg/cssom/#cssstylerule
 * @see http://www.w3.org/TR/DOM-Level-2-Style/css.html#CSS-CSSStyleRule
 */
CSSOM.CSSStyleRule = function CSSStyleRule() {
	CSSOM.CSSRule.call(this);
	this.selectorText = "";
	this.style = new CSSOM.CSSStyleDeclaration();
	this.style.parentRule = this;
};

CSSOM.CSSStyleRule.prototype = new CSSOM.CSSRule();
CSSOM.CSSStyleRule.prototype.constructor = CSSOM.CSSStyleRule;
CSSOM.CSSStyleRule.prototype.type = 1;

Object.defineProperty(CSSOM.CSSStyleRule.prototype, "cssText", {
	get: function() {
		var text;
		if (this.selectorText) {
			text = this.selectorText + " {" + this.style.cssText + "}";
		} else {
			text = "";
		}
		return text;
	},
	set: function(cssText) {
		var rule = CSSOM.CSSStyleRule.parse(cssText);
		this.style = rule.style;
		this.selectorText = rule.selectorText;
	}
});


/**
 * NON-STANDARD
 * lightweight version of parse.js.
 * @param {string} ruleText
 * @return CSSStyleRule
 */
CSSOM.CSSStyleRule.parse = function(ruleText) {
	var i = 0;
	var state = "selector";
	var index;
	var j = i;
	var buffer = "";

	var SIGNIFICANT_WHITESPACE = {
		"selector": true,
		"value": true
	};

	var styleRule = new CSSOM.CSSStyleRule();
	var name, priority="";

	for (var character; (character = ruleText.charAt(i)); i++) {

		switch (character) {

		case " ":
		case "\t":
		case "\r":
		case "\n":
		case "\f":
			if (SIGNIFICANT_WHITESPACE[state]) {
				// Squash 2 or more white-spaces in the row into 1
				switch (ruleText.charAt(i - 1)) {
					case " ":
					case "\t":
					case "\r":
					case "\n":
					case "\f":
						break;
					default:
						buffer += " ";
						break;
				}
			}
			break;

		// String
		case '"':
			j = i + 1;
			index = ruleText.indexOf('"', j) + 1;
			if (!index) {
				throw '" is missing';
			}
			buffer += ruleText.slice(i, index);
			i = index - 1;
			break;

		case "'":
			j = i + 1;
			index = ruleText.indexOf("'", j) + 1;
			if (!index) {
				throw "' is missing";
			}
			buffer += ruleText.slice(i, index);
			i = index - 1;
			break;

		// Comment
		case "/":
			if (ruleText.charAt(i + 1) === "*") {
				i += 2;
				index = ruleText.indexOf("*/", i);
				if (index === -1) {
					throw new SyntaxError("Missing */");
				} else {
					i = index + 1;
				}
			} else {
				buffer += character;
			}
			break;

		case "{":
			if (state === "selector") {
				styleRule.selectorText = buffer.trim();
				buffer = "";
				state = "name";
			}
			break;

		case ":":
			if (state === "name") {
				name = buffer.trim();
				buffer = "";
				state = "value";
			} else {
				buffer += character;
			}
			break;

		case "!":
			if (state === "value" && ruleText.indexOf("!important", i) === i) {
				priority = "important";
				i += "important".length;
			} else {
				buffer += character;
			}
			break;

		case ";":
			if (state === "value") {
				styleRule.style.setProperty(name, buffer.trim(), priority);
				priority = "";
				buffer = "";
				state = "name";
			} else {
				buffer += character;
			}
			break;

		case "}":
			if (state === "value") {
				styleRule.style.setProperty(name, buffer.trim(), priority);
				priority = "";
				buffer = "";
			} else if (state === "name") {
				break;
			} else {
				buffer += character;
			}
			state = "selector";
			break;

		default:
			buffer += character;
			break;

		}
	}

	return styleRule;

};


//.CommonJS
exports.CSSStyleRule = CSSOM.CSSStyleRule;
///CommonJS
//.CommonJS
var CSSOM = CSSOM||{};
///CommonJS


/**
 * @constructor
 * @see http://dev.w3.org/csswg/cssom/#the-medialist-interface
 */
CSSOM.MediaList = function MediaList(){
	this.length = 0;
};

CSSOM.MediaList.prototype = {

	constructor: CSSOM.MediaList,

	/**
	 * @return {string}
	 */
	get mediaText() {
		return Array.prototype.join.call(this, ", ");
	},

	/**
	 * @param {string} value
	 */
	set mediaText(value) {
		var values = value.split(",");
		var length = this.length = values.length;
		for (var i=0; i<length; i++) {
			this[i] = values[i].trim();
		}
	},

	/**
	 * @param {string} medium
	 */
	appendMedium: function(medium) {
		if (Array.prototype.indexOf.call(this, medium) === -1) {
			this[this.length] = medium;
			this.length++;
		}
	},

	/**
	 * @param {string} medium
	 */
	deleteMedium: function(medium) {
		var index = Array.prototype.indexOf.call(this, medium);
		if (index !== -1) {
			Array.prototype.splice.call(this, index, 1);
		}
	}

};


//.CommonJS
exports.MediaList = CSSOM.MediaList;
///CommonJS
//.CommonJS
var CSSOM = CSSOM||{};
///CommonJS


/**
 * @constructor
 * @see http://dev.w3.org/csswg/cssom/#cssmediarule
 * @see http://www.w3.org/TR/DOM-Level-2-Style/css.html#CSS-CSSMediaRule
 */
CSSOM.CSSMediaRule = function CSSMediaRule() {
	CSSOM.CSSRule.call(this);
	this.media = new CSSOM.MediaList();
	this.cssRules = [];
};

CSSOM.CSSMediaRule.prototype = new CSSOM.CSSRule();
CSSOM.CSSMediaRule.prototype.constructor = CSSOM.CSSMediaRule;
CSSOM.CSSMediaRule.prototype.type = 4;
//FIXME
//CSSOM.CSSMediaRule.prototype.insertRule = CSSStyleSheet.prototype.insertRule;
//CSSOM.CSSMediaRule.prototype.deleteRule = CSSStyleSheet.prototype.deleteRule;

// http://opensource.apple.com/source/WebCore/WebCore-658.28/css/CSSMediaRule.cpp
Object.defineProperty(CSSOM.CSSMediaRule.prototype, "cssText", {
  get: function() {
    var cssTexts = [];
    for (var i=0, length=this.cssRules.length; i < length; i++) {
      cssTexts.push(this.cssRules[i].cssText);
    }
    return "@media " + this.media.mediaText + " {" + cssTexts.join("") + "}";
  }
});


//.CommonJS
exports.CSSMediaRule = CSSOM.CSSMediaRule;
///CommonJS
//.CommonJS
var CSSOM = CSSOM||{};
///CommonJS


/**
 * @constructor
 * @see http://dev.w3.org/csswg/cssom/#cssimportrule
 * @see http://www.w3.org/TR/DOM-Level-2-Style/css.html#CSS-CSSImportRule
 */
CSSOM.CSSImportRule = function CSSImportRule() {
	CSSOM.CSSRule.call(this);
	this.href = "";
	this.media = new CSSOM.MediaList();
	this.styleSheet = new CSSOM.CSSStyleSheet();
};

CSSOM.CSSImportRule.prototype = new CSSOM.CSSRule();
CSSOM.CSSImportRule.prototype.constructor = CSSOM.CSSImportRule;
CSSOM.CSSImportRule.prototype.type = 3;

Object.defineProperty(CSSOM.CSSImportRule.prototype, "cssText", {
  get: function() {
    var mediaText = this.media.mediaText;
    return "@import url(" + this.href + ")" + (mediaText ? " " + mediaText : "") + ";";
  },
  set: function(cssText) {
    var i = 0;

    /**
     * @import url(partial.css) screen, handheld;
     *        ||               |
     *        after-import     media
     *         |
     *         url
     */
    var state = '';

    var buffer = '';
    var index;
    for (var character; (character = cssText.charAt(i)); i++) {

      switch (character) {
        case ' ':
        case '\t':
        case '\r':
        case '\n':
        case '\f':
          if (state === 'after-import') {
            state = 'url';
          } else {
            buffer += character;
          }
          break;

        case '@':
          if (!state && cssText.indexOf('@import', i) === i) {
            state = 'after-import';
            i += 'import'.length;
            buffer = '';
          }
          break;

        case 'u':
          if (state === 'url' && cssText.indexOf('url(', i) === i) {
            index = cssText.indexOf(')', i + 1);
            if (index === -1) {
              throw i + ': ")" not found';
            }
            i += 'url('.length;
            var url = cssText.slice(i, index);
            if (url[0] === url[url.length - 1]) {
              if (url[0] === '"' || url[0] === "'") {
                url = url.slice(1, -1);
              }
            }
            this.href = url;
            i = index;
            state = 'media';
          }
          break;

        case '"':
          if (state === 'url') {
            index = cssText.indexOf('"', i + 1);
            if (!index) {
              throw i + ": '\"' not found";
            }
            this.href = cssText.slice(i + 1, index);
            i = index;
            state = 'media';
          }
          break;

        case "'":
          if (state === 'url') {
            index = cssText.indexOf("'", i + 1);
            if (!index) {
              throw i + ': "\'" not found';
            }
            this.href = cssText.slice(i + 1, index);
            i = index;
            state = 'media';
          }
          break;

        case ';':
          if (state === 'media') {
            if (buffer) {
              this.media.mediaText = buffer.trim();
            }
          }
          break;

        default:
          if (state === 'media') {
            buffer += character;
          }
          break;
      }
    }
  }
});


//.CommonJS
exports.CSSImportRule = CSSOM.CSSImportRule;
///CommonJS
//.CommonJS
var CSSOM = CSSOM||{};
///CommonJS


/**
 * @constructor
 * @see http://dev.w3.org/csswg/cssom/#css-font-face-rule
 */
CSSOM.CSSFontFaceRule = function CSSFontFaceRule() {
	CSSOM.CSSRule.call(this);
	this.style = new CSSOM.CSSStyleDeclaration();
	this.style.parentRule = this;
};

CSSOM.CSSFontFaceRule.prototype = new CSSOM.CSSRule();
CSSOM.CSSFontFaceRule.prototype.constructor = CSSOM.CSSFontFaceRule;
CSSOM.CSSFontFaceRule.prototype.type = 5;
//FIXME
//CSSOM.CSSFontFaceRule.prototype.insertRule = CSSStyleSheet.prototype.insertRule;
//CSSOM.CSSFontFaceRule.prototype.deleteRule = CSSStyleSheet.prototype.deleteRule;

// http://www.opensource.apple.com/source/WebCore/WebCore-955.66.1/css/WebKitCSSFontFaceRule.cpp
Object.defineProperty(CSSOM.CSSFontFaceRule.prototype, "cssText", {
  get: function() {
    return "@font-face {" + this.style.cssText + "}";
  }
});


//.CommonJS
exports.CSSFontFaceRule = CSSOM.CSSFontFaceRule;
///CommonJS
//.CommonJS
var CSSOM = CSSOM||{};
///CommonJS


/**
 * @constructor
 * @see http://www.w3.org/TR/shadow-dom/#host-at-rule
 */
CSSOM.CSSHostRule = function CSSHostRule() {
	CSSOM.CSSRule.call(this);
	this.cssRules = [];
};

CSSOM.CSSHostRule.prototype = new CSSOM.CSSRule();
CSSOM.CSSHostRule.prototype.constructor = CSSOM.CSSHostRule;
CSSOM.CSSHostRule.prototype.type = 1001;
//FIXME
//CSSOM.CSSHostRule.prototype.insertRule = CSSStyleSheet.prototype.insertRule;
//CSSOM.CSSHostRule.prototype.deleteRule = CSSStyleSheet.prototype.deleteRule;

Object.defineProperty(CSSOM.CSSHostRule.prototype, "cssText", {
	get: function() {
		var cssTexts = [];
		for (var i=0, length=this.cssRules.length; i < length; i++) {
			cssTexts.push(this.cssRules[i].cssText);
		}
		return "@host {" + cssTexts.join("") + "}";
	}
});


//.CommonJS
exports.CSSHostRule = CSSOM.CSSHostRule;
///CommonJS
//.CommonJS
var CSSOM = CSSOM||{};
///CommonJS


/**
 * @constructor
 * @see http://dev.w3.org/csswg/cssom/#the-stylesheet-interface
 */
CSSOM.StyleSheet = function StyleSheet() {
	this.parentStyleSheet = null;
};


//.CommonJS
exports.StyleSheet = CSSOM.StyleSheet;
///CommonJS
//.CommonJS
var CSSOM = CSSOM||{};
///CommonJS


/**
 * @constructor
 * @see http://www.w3.org/TR/DOM-Level-2-Style/css.html#CSS-CSSStyleSheet
 */
CSSOM.CSSStyleSheet = function CSSStyleSheet() {
	CSSOM.StyleSheet.call(this);
	this.cssRules = [];
};


CSSOM.CSSStyleSheet.prototype = new CSSOM.StyleSheet();
CSSOM.CSSStyleSheet.prototype.constructor = CSSOM.CSSStyleSheet;


/**
 * Used to insert a new rule into the style sheet. The new rule now becomes part of the cascade.
 *
 *   sheet = new Sheet("body {margin: 0}")
 *   sheet.toString()
 *   -> "body{margin:0;}"
 *   sheet.insertRule("img {border: none}", 0)
 *   -> 0
 *   sheet.toString()
 *   -> "img{border:none;}body{margin:0;}"
 *
 * @param {string} rule
 * @param {number} index
 * @see http://www.w3.org/TR/DOM-Level-2-Style/css.html#CSS-CSSStyleSheet-insertRule
 * @return {number} The index within the style sheet's rule collection of the newly inserted rule.
 */
CSSOM.CSSStyleSheet.prototype.insertRule = function(rule, index) {
	if (index < 0 || index > this.cssRules.length) {
		throw new RangeError("INDEX_SIZE_ERR");
	}
	var cssRule = CSSOM.parse(rule).cssRules[0];
	cssRule.parentStyleSheet = this;
	this.cssRules.splice(index, 0, cssRule);
	return index;
};


/**
 * Used to delete a rule from the style sheet.
 *
 *   sheet = new Sheet("img{border:none} body{margin:0}")
 *   sheet.toString()
 *   -> "img{border:none;}body{margin:0;}"
 *   sheet.deleteRule(0)
 *   sheet.toString()
 *   -> "body{margin:0;}"
 *
 * @param {number} index within the style sheet's rule list of the rule to remove.
 * @see http://www.w3.org/TR/DOM-Level-2-Style/css.html#CSS-CSSStyleSheet-deleteRule
 */
CSSOM.CSSStyleSheet.prototype.deleteRule = function(index) {
	if (index < 0 || index >= this.cssRules.length) {
		throw new RangeError("INDEX_SIZE_ERR");
	}
	this.cssRules.splice(index, 1);
};


/**
 * NON-STANDARD
 * @return {string} serialize stylesheet
 */
CSSOM.CSSStyleSheet.prototype.toString = function() {
	var result = "";
	var rules = this.cssRules;
	for (var i=0; i<rules.length; i++) {
		result += rules[i].cssText + "\n";
	}
	return result;
};


//.CommonJS
exports.CSSStyleSheet = CSSOM.CSSStyleSheet;
///CommonJS
//.CommonJS
var CSSOM = CSSOM||{};
///CommonJS


/**
 * @constructor
 * @see http://www.w3.org/TR/css3-animations/#DOM-CSSKeyframesRule
 */
CSSOM.CSSKeyframesRule = function CSSKeyframesRule() {
	CSSOM.CSSRule.call(this);
	this.name = '';
	this.cssRules = [];
};

CSSOM.CSSKeyframesRule.prototype = new CSSOM.CSSRule();
CSSOM.CSSKeyframesRule.prototype.constructor = CSSOM.CSSKeyframesRule;
CSSOM.CSSKeyframesRule.prototype.type = 8;
//FIXME
//CSSOM.CSSKeyframesRule.prototype.insertRule = CSSStyleSheet.prototype.insertRule;
//CSSOM.CSSKeyframesRule.prototype.deleteRule = CSSStyleSheet.prototype.deleteRule;

// http://www.opensource.apple.com/source/WebCore/WebCore-955.66.1/css/WebKitCSSKeyframesRule.cpp
Object.defineProperty(CSSOM.CSSKeyframesRule.prototype, "cssText", {
  get: function() {
    var cssTexts = [];
    for (var i=0, length=this.cssRules.length; i < length; i++) {
      cssTexts.push("  " + this.cssRules[i].cssText);
    }
    return "@" + (this._vendorPrefix || '') + "keyframes " + this.name + " { \n" + cssTexts.join("\n") + "\n}";
  }
});


//.CommonJS
exports.CSSKeyframesRule = CSSOM.CSSKeyframesRule;
///CommonJS
//.CommonJS
var CSSOM = CSSOM||{};
///CommonJS


/**
 * @constructor
 * @see http://www.w3.org/TR/css3-animations/#DOM-CSSKeyframeRule
 */
CSSOM.CSSKeyframeRule = function CSSKeyframeRule() {
	CSSOM.CSSRule.call(this);
	this.keyText = '';
	this.style = new CSSOM.CSSStyleDeclaration();
	this.style.parentRule = this;
};

CSSOM.CSSKeyframeRule.prototype = new CSSOM.CSSRule();
CSSOM.CSSKeyframeRule.prototype.constructor = CSSOM.CSSKeyframeRule;
CSSOM.CSSKeyframeRule.prototype.type = 9;
//FIXME
//CSSOM.CSSKeyframeRule.prototype.insertRule = CSSStyleSheet.prototype.insertRule;
//CSSOM.CSSKeyframeRule.prototype.deleteRule = CSSStyleSheet.prototype.deleteRule;

// http://www.opensource.apple.com/source/WebCore/WebCore-955.66.1/css/WebKitCSSKeyframeRule.cpp
Object.defineProperty(CSSOM.CSSKeyframeRule.prototype, "cssText", {
  get: function() {
    return this.keyText + " {" + this.style.cssText + "} ";
  }
});


//.CommonJS
exports.CSSKeyframeRule = CSSOM.CSSKeyframeRule;
///CommonJS
//.CommonJS
var CSSOM = CSSOM||{};
///CommonJS


/**
 * @constructor
 * @see https://developer.mozilla.org/en/CSS/@-moz-document
 */
CSSOM.MatcherList = function MatcherList(){
    this.length = 0;
};

CSSOM.MatcherList.prototype = {

    constructor: CSSOM.MatcherList,

    /**
     * @return {string}
     */
    get matcherText() {
        return Array.prototype.join.call(this, ", ");
    },

    /**
     * @param {string} value
     */
    set matcherText(value) {
        // just a temporary solution, actually it may be wrong by just split the value with ',', because a url can include ','.
        var values = value.split(",");
        var length = this.length = values.length;
        for (var i=0; i<length; i++) {
            this[i] = values[i].trim();
        }
    },

    /**
     * @param {string} matcher
     */
    appendMatcher: function(matcher) {
        if (Array.prototype.indexOf.call(this, matcher) === -1) {
            this[this.length] = matcher;
            this.length++;
        }
    },

    /**
     * @param {string} matcher
     */
    deleteMatcher: function(matcher) {
        var index = Array.prototype.indexOf.call(this, matcher);
        if (index !== -1) {
            Array.prototype.splice.call(this, index, 1);
        }
    }

};


//.CommonJS
exports.MatcherList = CSSOM.MatcherList;
///CommonJS
//.CommonJS
var CSSOM = CSSOM||{};
///CommonJS


/**
 * @constructor
 * @see https://developer.mozilla.org/en/CSS/@-moz-document
 */
CSSOM.CSSDocumentRule = function CSSDocumentRule() {
    CSSOM.CSSRule.call(this);
    this.matcher = new CSSOM.MatcherList();
    this.cssRules = [];
};

CSSOM.CSSDocumentRule.prototype = new CSSOM.CSSRule();
CSSOM.CSSDocumentRule.prototype.constructor = CSSOM.CSSDocumentRule;
CSSOM.CSSDocumentRule.prototype.type = 10;
//FIXME
//CSSOM.CSSDocumentRule.prototype.insertRule = CSSStyleSheet.prototype.insertRule;
//CSSOM.CSSDocumentRule.prototype.deleteRule = CSSStyleSheet.prototype.deleteRule;

Object.defineProperty(CSSOM.CSSDocumentRule.prototype, "cssText", {
  get: function() {
    var cssTexts = [];
    for (var i=0, length=this.cssRules.length; i < length; i++) {
        cssTexts.push(this.cssRules[i].cssText);
    }
    return "@-moz-document " + this.matcher.matcherText + " {" + cssTexts.join("") + "}";
  }
});


//.CommonJS
exports.CSSDocumentRule = CSSOM.CSSDocumentRule;
///CommonJS
//.CommonJS
var CSSOM = CSSOM||{};
///CommonJS


/**
 * @constructor
 * @see http://www.w3.org/TR/DOM-Level-2-Style/css.html#CSS-CSSValue
 *
 * TODO: add if needed
 */
CSSOM.CSSValue = function CSSValue() {
};

CSSOM.CSSValue.prototype = {
	constructor: CSSOM.CSSValue,

	// @see: http://www.w3.org/TR/DOM-Level-2-Style/css.html#CSS-CSSValue
	set cssText(text) {
		var name = this._getConstructorName();

		throw new Error('DOMException: property "cssText" of "' + name + '" is readonly and can not be replaced with "' + text + '"!');
	},

	get cssText() {
		var name = this._getConstructorName();

		throw new Error('getter "cssText" of "' + name + '" is not implemented!');
	},

	_getConstructorName: function() {
		var s = this.constructor.toString(),
				c = s.match(/function\s([^\(]+)/),
				name = c[1];

		return name;
	}
};


//.CommonJS
exports.CSSValue = CSSOM.CSSValue;
///CommonJS
//.CommonJS
var CSSOM = CSSOM||{};
///CommonJS


/**
 * @constructor
 * @see http://msdn.microsoft.com/en-us/library/ms537634(v=vs.85).aspx
 *
 */
CSSOM.CSSValueExpression = function CSSValueExpression(token, idx) {
	this._token = token;
	this._idx = idx;
};

CSSOM.CSSValueExpression.prototype = new CSSOM.CSSValue();
CSSOM.CSSValueExpression.prototype.constructor = CSSOM.CSSValueExpression;

/**
 * parse css expression() value
 *
 * @return {Object}
 *         - error:
 *         or
 *         - idx:
 *         - expression:
 *
 * Example:
 *
 * .selector {
 *		zoom: expression(documentElement.clientWidth > 1000 ? '1000px' : 'auto');
 * }
 */
CSSOM.CSSValueExpression.prototype.parse = function() {
	var token = this._token,
			idx = this._idx;

	var character = '',
			expression = '',
			error = '',
			info,
			paren = [];


	for (; ; ++idx) {
		character = token.charAt(idx);

		// end of token
		if (character === '') {
			error = 'css expression error: unfinished expression!';
			break;
		}

		switch(character) {
			case '(':
				paren.push(character);
				expression += character;
				break;

			case ')':
				paren.pop(character);
				expression += character;
				break;

			case '/':
				if ((info = this._parseJSComment(token, idx))) { // comment?
					if (info.error) {
						error = 'css expression error: unfinished comment in expression!';
					} else {
						idx = info.idx;
						// ignore the comment
					}
				} else if ((info = this._parseJSRexExp(token, idx))) { // regexp
					idx = info.idx;
					expression += info.text;
				} else { // other
					expression += character;
				}
				break;

			case "'":
			case '"':
				info = this._parseJSString(token, idx, character);
				if (info) { // string
					idx = info.idx;
					expression += info.text;
				} else {
					expression += character;
				}
				break;

			default:
				expression += character;
				break;
		}

		if (error) {
			break;
		}

		// end of expression
		if (paren.length === 0) {
			break;
		}
	}

	var ret;
	if (error) {
		ret = {
			error: error
		};
	} else {
		ret = {
			idx: idx,
			expression: expression
		};
	}

	return ret;
};


/**
 *
 * @return {Object|false}
 *          - idx:
 *          - text:
 *          or
 *          - error:
 *          or
 *          false
 *
 */
CSSOM.CSSValueExpression.prototype._parseJSComment = function(token, idx) {
	var nextChar = token.charAt(idx + 1),
			text;

	if (nextChar === '/' || nextChar === '*') {
		var startIdx = idx,
				endIdx,
				commentEndChar;

		if (nextChar === '/') { // line comment
			commentEndChar = '\n';
		} else if (nextChar === '*') { // block comment
			commentEndChar = '*/';
		}

		endIdx = token.indexOf(commentEndChar, startIdx + 1 + 1);
		if (endIdx !== -1) {
			endIdx = endIdx + commentEndChar.length - 1;
			text = token.substring(idx, endIdx + 1);
			return {
				idx: endIdx,
				text: text
			};
		} else {
			var error = 'css expression error: unfinished comment in expression!';
			return {
				error: error
			};
		}
	} else {
		return false;
	}
};


/**
 *
 * @return {Object|false}
 *					- idx:
 *					- text:
 *					or
 *					false
 *
 */
CSSOM.CSSValueExpression.prototype._parseJSString = function(token, idx, sep) {
	var endIdx = this._findMatchedIdx(token, idx, sep),
			text;

	if (endIdx === -1) {
		return false;
	} else {
		text = token.substring(idx, endIdx + sep.length);

		return {
			idx: endIdx,
			text: text
		};
	}
};


/**
 * parse regexp in css expression
 *
 * @return {Object|false}
 *				- idx:
 *				- regExp:
 *				or
 *				false
 */

/*

all legal RegExp

/a/
(/a/)
[/a/]
[12, /a/]

!/a/

+/a/
-/a/
* /a/
/ /a/
%/a/

===/a/
!==/a/
==/a/
!=/a/
>/a/
>=/a/
</a/
<=/a/

&/a/
|/a/
^/a/
~/a/
<</a/
>>/a/
>>>/a/

&&/a/
||/a/
?/a/
=/a/
,/a/

		delete /a/
				in /a/
instanceof /a/
				new /a/
		typeof /a/
			void /a/

*/
CSSOM.CSSValueExpression.prototype._parseJSRexExp = function(token, idx) {
	var before = token.substring(0, idx).replace(/\s+$/, ""),
			legalRegx = [
				/^$/,
				/\($/,
				/\[$/,
				/\!$/,
				/\+$/,
				/\-$/,
				/\*$/,
				/\/\s+/,
				/\%$/,
				/\=$/,
				/\>$/,
				/<$/,
				/\&$/,
				/\|$/,
				/\^$/,
				/\~$/,
				/\?$/,
				/\,$/,
				/delete$/,
				/in$/,
				/instanceof$/,
				/new$/,
				/typeof$/,
				/void$/
			];

	var isLegal = legalRegx.some(function(reg) {
		return reg.test(before);
	});

	if (!isLegal) {
		return false;
	} else {
		var sep = '/';

		// same logic as string
		return this._parseJSString(token, idx, sep);
	}
};


/**
 *
 * find next sep(same line) index in `token`
 *
 * @return {Number}
 *
 */
CSSOM.CSSValueExpression.prototype._findMatchedIdx = function(token, idx, sep) {
	var startIdx = idx,
			endIdx;

	var NOT_FOUND = -1;

	while(true) {
		endIdx = token.indexOf(sep, startIdx + 1);

		if (endIdx === -1) { // not found
			endIdx = NOT_FOUND;
			break;
		} else {
			var text = token.substring(idx + 1, endIdx),
					matched = text.match(/\\+$/);
			if (!matched || matched[0] % 2 === 0) { // not escaped
				break;
			} else {
				startIdx = endIdx;
			}
		}
	}

	// boundary must be in the same line(js sting or regexp)
	var nextNewLineIdx = token.indexOf('\n', idx + 1);
	if (nextNewLineIdx < endIdx) {
		endIdx = NOT_FOUND;
	}


	return endIdx;
};




//.CommonJS
exports.CSSValueExpression = CSSOM.CSSValueExpression;
///CommonJS
//.CommonJS
var CSSOM = CSSOM||{};
///CommonJS


/**
 * @param {string} token
 */
CSSOM.parse = function parse(token) {

	var i = 0;

	/**
		"before-selector" or
		"selector" or
		"atRule" or
		"atBlock" or
		"before-name" or
		"name" or
		"before-value" or
		"value"
	*/
	var state = "before-selector";

	var index;
	var buffer = "";
	var valueParenthesisDepth = 0;

	var SIGNIFICANT_WHITESPACE = {
		"selector": true,
		"value": true,
		"value-parenthesis": true,
		"atRule": true,
		"importRule-begin": true,
		"importRule": true,
		"atBlock": true,
		'documentRule-begin': true
	};

	var styleSheet = new CSSOM.CSSStyleSheet();

	// @type CSSStyleSheet|CSSMediaRule|CSSFontFaceRule|CSSKeyframesRule|CSSDocumentRule
	var currentScope = styleSheet;

	// @type CSSMediaRule|CSSKeyframesRule|CSSDocumentRule
	var parentRule;

	var name, priority="", styleRule, mediaRule, importRule, fontFaceRule, keyframesRule, documentRule, hostRule;

	var atKeyframesRegExp = /@(-(?:\w+-)+)?keyframes/g;

	var parseError = function(message) {
		var lines = token.substring(0, i).split('\n');
		var lineCount = lines.length;
		var charCount = lines.pop().length + 1;
		var error = new Error(message + ' (line ' + lineCount + ', char ' + charCount + ')');
		error.line = lineCount;
		/* jshint sub : true */
		error['char'] = charCount;
		error.styleSheet = styleSheet;
		throw error;
	};

	for (var character; (character = token.charAt(i)); i++) {

		switch (character) {

		case " ":
		case "\t":
		case "\r":
		case "\n":
		case "\f":
			if (SIGNIFICANT_WHITESPACE[state]) {
				buffer += character;
			}
			break;

		// String
		case '"':
			index = i + 1;
			do {
				index = token.indexOf('"', index) + 1;
				if (!index) {
					parseError('Unmatched "');
				}
			} while (token[index - 2] === '\\');
			buffer += token.slice(i, index);
			i = index - 1;
			switch (state) {
				case 'before-value':
					state = 'value';
					break;
				case 'importRule-begin':
					state = 'importRule';
					break;
			}
			break;

		case "'":
			index = i + 1;
			do {
				index = token.indexOf("'", index) + 1;
				if (!index) {
					parseError("Unmatched '");
				}
			} while (token[index - 2] === '\\');
			buffer += token.slice(i, index);
			i = index - 1;
			switch (state) {
				case 'before-value':
					state = 'value';
					break;
				case 'importRule-begin':
					state = 'importRule';
					break;
			}
			break;

		// Comment
		case "/":
			if (token.charAt(i + 1) === "*") {
				i += 2;
				index = token.indexOf("*/", i);
				if (index === -1) {
					parseError("Missing */");
				} else {
					i = index + 1;
				}
			} else {
				buffer += character;
			}
			if (state === "importRule-begin") {
				buffer += " ";
				state = "importRule";
			}
			break;

		// At-rule
		case "@":
			if (token.indexOf("@-moz-document", i) === i) {
				state = "documentRule-begin";
				documentRule = new CSSOM.CSSDocumentRule();
				documentRule.__starts = i;
				i += "-moz-document".length;
				buffer = "";
				break;
			} else if (token.indexOf("@media", i) === i) {
				state = "atBlock";
				mediaRule = new CSSOM.CSSMediaRule();
				mediaRule.__starts = i;
				i += "media".length;
				buffer = "";
				break;
			} else if (token.indexOf("@host", i) === i) {
				state = "hostRule-begin";
				i += "host".length;
				hostRule = new CSSOM.CSSHostRule();
				hostRule.__starts = i;
				buffer = "";
				break;
			} else if (token.indexOf("@import", i) === i) {
				state = "importRule-begin";
				i += "import".length;
				buffer += "@import";
				break;
			} else if (token.indexOf("@font-face", i) === i) {
				state = "fontFaceRule-begin";
				i += "font-face".length;
				fontFaceRule = new CSSOM.CSSFontFaceRule();
				fontFaceRule.__starts = i;
				buffer = "";
				break;
			} else {
				atKeyframesRegExp.lastIndex = i;
				var matchKeyframes = atKeyframesRegExp.exec(token);
				if (matchKeyframes && matchKeyframes.index === i) {
					state = "keyframesRule-begin";
					keyframesRule = new CSSOM.CSSKeyframesRule();
					keyframesRule.__starts = i;
					keyframesRule._vendorPrefix = matchKeyframes[1]; // Will come out as undefined if no prefix was found
					i += matchKeyframes[0].length - 1;
					buffer = "";
					break;
				} else if (state === "selector") {
					state = "atRule";
				}
			}
			buffer += character;
			break;

		case "{":
			if (state === "selector" || state === "atRule") {
				styleRule.selectorText = buffer.trim();
				styleRule.style.__starts = i;
				buffer = "";
				state = "before-name";
			} else if (state === "atBlock") {
				mediaRule.media.mediaText = buffer.trim();
				currentScope = parentRule = mediaRule;
				mediaRule.parentStyleSheet = styleSheet;
				buffer = "";
				state = "before-selector";
			} else if (state === "hostRule-begin") {
				currentScope = parentRule = hostRule;
				hostRule.parentStyleSheet = styleSheet;
				buffer = "";
				state = "before-selector";
			} else if (state === "fontFaceRule-begin") {
				if (parentRule) {
					fontFaceRule.parentRule = parentRule;
				}
				fontFaceRule.parentStyleSheet = styleSheet;
				styleRule = fontFaceRule;
				buffer = "";
				state = "before-name";
			} else if (state === "keyframesRule-begin") {
				keyframesRule.name = buffer.trim();
				if (parentRule) {
					keyframesRule.parentRule = parentRule;
				}
				keyframesRule.parentStyleSheet = styleSheet;
				currentScope = parentRule = keyframesRule;
				buffer = "";
				state = "keyframeRule-begin";
			} else if (state === "keyframeRule-begin") {
				styleRule = new CSSOM.CSSKeyframeRule();
				styleRule.keyText = buffer.trim();
				styleRule.__starts = i;
				buffer = "";
				state = "before-name";
			} else if (state === "documentRule-begin") {
				// FIXME: what if this '{' is in the url text of the match function?
				documentRule.matcher.matcherText = buffer.trim();
				if (parentRule) {
					documentRule.parentRule = parentRule;
				}
				currentScope = parentRule = documentRule;
				documentRule.parentStyleSheet = styleSheet;
				buffer = "";
				state = "before-selector";
			}
			break;

		case ":":
			if (state === "name") {
				name = buffer.trim();
				buffer = "";
				state = "before-value";
			} else {
				buffer += character;
			}
			break;

		case "(":
			if (state === 'value') {
				// ie css expression mode
				if (buffer.trim() === 'expression') {
					var info = (new CSSOM.CSSValueExpression(token, i)).parse();

					if (info.error) {
						parseError(info.error);
					} else {
						buffer += info.expression;
						i = info.idx;
					}
				} else {
					state = 'value-parenthesis';
					//always ensure this is reset to 1 on transition
					//from value to value-parenthesis
					valueParenthesisDepth = 1;
					buffer += character;
				}
			} else if (state === 'value-parenthesis') {
				valueParenthesisDepth++;
				buffer += character;
			} else {
				buffer += character;
			}
			break;

		case ")":
			if (state === 'value-parenthesis') {
				valueParenthesisDepth--;
				if (valueParenthesisDepth === 0) state = 'value';
			}
			buffer += character;
			break;

		case "!":
			if (state === "value" && token.indexOf("!important", i) === i) {
				priority = "important";
				i += "important".length;
			} else {
				buffer += character;
			}
			break;

		case ";":
			switch (state) {
				case "value":
					styleRule.style.setProperty(name, buffer.trim(), priority);
					priority = "";
					buffer = "";
					state = "before-name";
					break;
				case "atRule":
					buffer = "";
					state = "before-selector";
					break;
				case "importRule":
					importRule = new CSSOM.CSSImportRule();
					importRule.parentStyleSheet = importRule.styleSheet.parentStyleSheet = styleSheet;
					importRule.cssText = buffer + character;
					styleSheet.cssRules.push(importRule);
					buffer = "";
					state = "before-selector";
					break;
				default:
					buffer += character;
					break;
			}
			break;

		case "}":
			switch (state) {
				case "value":
					styleRule.style.setProperty(name, buffer.trim(), priority);
					priority = "";
					/* falls through */
				case "before-name":
				case "name":
					styleRule.__ends = i + 1;
					if (parentRule) {
						styleRule.parentRule = parentRule;
					}
					styleRule.parentStyleSheet = styleSheet;
					currentScope.cssRules.push(styleRule);
					buffer = "";
					if (currentScope.constructor === CSSOM.CSSKeyframesRule) {
						state = "keyframeRule-begin";
					} else {
						state = "before-selector";
					}
					break;
				case "keyframeRule-begin":
				case "before-selector":
				case "selector":
					// End of media/document rule.
					if (!parentRule) {
						parseError("Unexpected }");
					}
					currentScope.__ends = i + 1;
					// Nesting rules aren't supported yet
					styleSheet.cssRules.push(currentScope);
					currentScope = styleSheet;
					parentRule = null;
					buffer = "";
					state = "before-selector";
					break;
			}
			break;

		default:
			switch (state) {
				case "before-selector":
					state = "selector";
					styleRule = new CSSOM.CSSStyleRule();
					styleRule.__starts = i;
					break;
				case "before-name":
					state = "name";
					break;
				case "before-value":
					state = "value";
					break;
				case "importRule-begin":
					state = "importRule";
					break;
			}
			buffer += character;
			break;
		}
	}

	return styleSheet;
};


//.CommonJS
exports.parse = CSSOM.parse;
// The following modules cannot be included sooner due to the mutual dependency with parse.js
///CommonJS
/**
 * Produces a deep copy of stylesheet — the instance variables of stylesheet are copied recursively.
 * @param {CSSStyleSheet|CSSOM.CSSStyleSheet} stylesheet
 * @nosideeffects
 * @return {CSSOM.CSSStyleSheet}
 */
CSSOM.clone = function clone(stylesheet) {

	var cloned = new CSSOM.CSSStyleSheet();

	var rules = stylesheet.cssRules;
	if (!rules) {
		return cloned;
	}

	var RULE_TYPES = {
		1: CSSOM.CSSStyleRule,
		4: CSSOM.CSSMediaRule,
		//3: CSSOM.CSSImportRule,
		//5: CSSOM.CSSFontFaceRule,
		//6: CSSOM.CSSPageRule,
		8: CSSOM.CSSKeyframesRule,
		9: CSSOM.CSSKeyframeRule
	};

	for (var i=0, rulesLength=rules.length; i < rulesLength; i++) {
		var rule = rules[i];
		var ruleClone = cloned.cssRules[i] = new RULE_TYPES[rule.type]();

		var style = rule.style;
		if (style) {
			var styleClone = ruleClone.style = new CSSOM.CSSStyleDeclaration();
			for (var j=0, styleLength=style.length; j < styleLength; j++) {
				var name = styleClone[j] = style[j];
				styleClone[name] = style[name];
				styleClone._importants[name] = style.getPropertyPriority(name);
			}
			styleClone.length = style.length;
		}

		if (rule.hasOwnProperty('keyText')) {
			ruleClone.keyText = rule.keyText;
		}

		if (rule.hasOwnProperty('selectorText')) {
			ruleClone.selectorText = rule.selectorText;
		}

		if (rule.hasOwnProperty('mediaText')) {
			ruleClone.mediaText = rule.mediaText;
		}

		if (rule.hasOwnProperty('cssRules')) {
			ruleClone.cssRules = clone(rule).cssRules;
		}
	}

	return cloned;

};

//.CommonJS
exports.clone = CSSOM.clone;
///CommonJS
})(this);


/***/ },

/***/ "./Builder.babel.js"
/*!**************************!*\
  !*** ./Builder.babel.js ***!
  \**************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Builder)
/* harmony export */ });
/***********************************************
Copyright 2016 - 2016
***********************************************/
/* v1.0.0 */

/*------------------------------------------------
Builderのベースクラス
------------------------------------------------*/
  class Builder {

    /**コンストラクタ**/
    constructor(options) {
      var self = this;
      this._options = options;//生成オプション
      this.nodes = [];//生成物格納フィールド
      this.attributeDelimiter =" ";//各ノード間の区切り文字
    }
    getNodes(arg) {
      return this.nodes.join(arg || '\n');
    }
    addNode(node) {
      this.nodes.push(node);
    }
    /**
       getResult
       生成結果返却メソッド
       生成結果をラップするなどの可能が必要な場合はココに記載記載する
     **/
    getResult(arg) {
      return(`${this.getNodes()}`);
    }

    /**
       beforeCreateAttribute
       属性ノードで各Builderを呼び出す前に1回だけ実行されます。
       特定の属性を書き換えるといったケースで利用してください

    **/
    beforeCreateAttribute(attributes) {}

    /**
       createAttribute_text
       属性ノードで呼ばれます
       key:属性名
       attribute:ノード

    **/
    createAttribute_text(key, attribute) {}

    //createAttribute_keyonly(key){}
    createAttribute(key, attributes){}

    /**
       createAttribute_script
       Scriptタイプの属性ノードで呼ばれます
       attributeがScriptタイプの場合に呼び出されます
       key:属性名
       attribute:ノード

    **/
    createAttribute_script(key, attribute) {}

    beforeCreateTagElement(src, isContainer,state) {}

    /**
       createTagElement_open
       タグ開始のノードで呼ばれます
       src:{name:タグ名、attributes：ノードに含まれる属性（MAP）}
       attributes:ノードに含まれる属性が入ってます
       isContainer:子要素を含む場合はtrueになります。
       state:{depth:インデント数}

    **/
    createTagElement_open(src, attributes, isContainer,state) {}

    /**
       createTagElement_close
       タグ終了のノードで呼ばれます
       src:{name:タグ名}
       state:{depth:インデント数}

    **/
    createTagElement_close(src,state) {}

    beforeCreateNodes(src,state) {}

    /**
       createTextElement
       テキストタイプの末端ノードで呼ばれます
       src:{data:テキスト}
       state:{depth:インデント数}

    **/
    createTextElement(src,state) {}

    createCommentElement(src,state) {}
    beforeCreateScriptElement(src, isContainer,state) {}
    createScriptElement_open(src, isContainer,state) {}
    createScriptElement_close(src,state) {}

    /**
       beforeCompile
       各Builderを呼び出す前に1回だけ実行されます。
       特定のノードを書き換えるといったケースで利用してください

    **/
    beforeCompile(src) {}
  }


/***/ },

/***/ "./CSSBuilder.babel.js"
/*!*****************************!*\
  !*** ./CSSBuilder.babel.js ***!
  \*****************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CSSBuilder)
/* harmony export */ });
/* harmony import */ var _Builder_babel_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Builder.babel.js */ "./Builder.babel.js");
/***********************************************
Copyright 2016 - 2016
***********************************************/
/* v1.0.0 */




/*------------------------------------------------
CSSBuilder
htmlに指定されたstyleをCSSに分離します。
------------------------------------------------*/
  class CSSBuilder extends _Builder_babel_js__WEBPACK_IMPORTED_MODULE_0__["default"]{

    createAttribute(key,attributes) {
      if(key=='style'){
        return(`${attributes.join('')}`);
      }
    }
    /**
       createAttribute_text
       属性ノードで呼ばれます
       このBuilderではstyle属性の場合は値を返します

    **/
    createAttribute_text(key, attribute,state) {
      if(key=='style'){
         return(`${attribute.data||''}`); //CSSの要素　例:height:30px;
      }
    };
    createAttribute_script(key, attribute,state) {
      if(key=='style'){
        return(`${attribute.data||''}`);
      }
    };

    /**
       createTagElement_open
       タグ開始のノードで呼ばれます
       src:{name:タグ名、attributes：ノードに含まれる属性（MAP）}
       attributes:ノードに含まれる属性が入ってます
       isContainer:子要素を含む場合はtrueになります。
       state:{depth:インデント数}

    **/
    createTagElement_open(src, attributes, isContainer,state) {
      if(!src.attributes) return;
      var id = '';
      if(src.attributes['id']){ //id指定がある場合のみCSS化します。
        src.attributes['id'].forEach(function(_src) {
            if(_src.type=='text') id = `${id}${_src.data}`;
            if(_src.type=='script' && _src.langName== 'singleMustache' ) id = `${id}{${_src.data}}`;
        }, this);
      }
      if(id){this.nodes.push(`
        .${id} {
          ${' '+attributes}
        }`);
        delete src.attributes['style'];
      }
    }
  };


/***/ },

/***/ "./DebugBuilder.babel.js"
/*!*******************************!*\
  !*** ./DebugBuilder.babel.js ***!
  \*******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ DebugBuilder)
/* harmony export */ });
/* harmony import */ var _Builder_babel_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Builder.babel.js */ "./Builder.babel.js");
/***********************************************
Copyright 2016 - 2016
***********************************************/
/* v1.0.0 */




/*------------------------------------------------
DebugBuilder
------------------------------------------------*/
  class DebugBuilder extends _Builder_babel_js__WEBPACK_IMPORTED_MODULE_0__["default"]{

    /**
       beforeCompile
       各Builderを呼び出す前に1回だけ実行されます。
       このタイミングでhtml内のwebComponent定義を取得して利用可能な形式に変換します。
    **/
    beforeCompile(src){
      console.log('DebugBuilder',src);
    }
  };


/***/ },

/***/ "./HtmlBuilder.babel.js"
/*!******************************!*\
  !*** ./HtmlBuilder.babel.js ***!
  \******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ HtmlBuilder)
/* harmony export */ });
/* harmony import */ var _Builder_babel_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Builder.babel.js */ "./Builder.babel.js");
/***********************************************
Copyright 2016 - 2016
***********************************************/
/* v1.0.0 */



  class HtmlBuilder extends _Builder_babel_js__WEBPACK_IMPORTED_MODULE_0__["default"]{
      constructor() {
        super()
        this.emptyTags = {area: 1, base: 1, basefont: 1, br: 1, col: 1, frame: 1, hr: 1, img: 1, input: 1, isindex: 1, link: 1, meta: 1, param: 1, embed: 1, '?xml': 1, wbr: 1}
      }

      createAttribute(key,attributes) {
        if(attributes.length==0) return(`${key}`);
        return(`${key}='${attributes.join('')}'`);
      }
      createAttribute_text(key, attribute,state) {
        return(`${attribute.data||''}`);
      }
      createAttribute_script(key, attribute,state) {
        return(`{${attribute.data||''}}`);
      }
      
      //todo createCommentElement(src,state) {}
      createCommentElement(src,state) {
        return(`${Array(state.depth).join('\t')}<!-- ${src.data} -->`);
      }

      //todo isContainerは可能なtagが決まっているので、そこを考慮しないとdomが壊れる
      createTagElement_open(src, attributes, isContainer,state) {
        if(src.name=='script'){
          return(`${Array(state.depth).join('\t')}<${src.name}${attributes}>${isContainer?'':'</'+src.name+'>'}`);
        }
        let emptyTagFlg = this.emptyTags[src.name]||false
        let reqCloseTag = !isContainer && !emptyTagFlg
        let closeTag = reqCloseTag ? `</${src.name}>` : ''
        return(`${Array(state.depth).join('\t')}<${src.name}${attributes}${emptyTagFlg?' /': ''}>${reqCloseTag? closeTag : ''}`);
      }
      createTagElement_close(src,state) {
        return(`${Array(state.depth).join('\t')}</${src.name}>`);
      }
      createTextElement(src,state) {
        return(`${Array(state.depth).join('\t')}${src.data}`);
      }
      createScriptElement_open(src, isContainer,state){
        if(!isContainer) return(`${Array(state.depth).join('\t')}{${src.data}}`);
      }
  }


/***/ },

/***/ "./IncrementalDomBuilder.babel.js"
/*!****************************************!*\
  !*** ./IncrementalDomBuilder.babel.js ***!
  \****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ IncrementalDomBuilder)
/* harmony export */ });
/* harmony import */ var _Builder_babel_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Builder.babel.js */ "./Builder.babel.js");



class IncrementalDomBuilder extends _Builder_babel_js__WEBPACK_IMPORTED_MODULE_0__["default"]{
    createAttribute(key,attributes) {
      return(`${attributes.join(' ')}`);
    }
    createAttribute_text(key, attribute,state) {
      return(`${key}=\\'${attribute.data}\\'`);
    };
    createAttribute_script(key, attribute,state) {
      return(`${key}='+${attribute.data}+'`);
    };
    createTagElement_open(src, attributes, isContainer,state) {
      return(`${Array(state.depth).join('\t')}${isContainer?'elementOpen':'elementVoid'}('${src.name}', '','${attributes}');// ${state.nodes.length}/${state.nodes.pos}`);
    }
    createTagElement_close(src,state) {
      return(`${Array(state.depth).join('\t')}elementClose('${src.name}');// ${state.nodes.length}/${state.nodes.pos} `);
    }
    createTextElement(src,state) {
      return(`${Array(state.depth).join('\t')}text('${src.data.replace(/\n/g,"").replace(/\'/g,"\\\'")}'); `);
    }
    createCommentElement(src,state) {
      return(`${Array(state.depth).join('\t')}/* ${src.data.replace(/\n/g,"").replace(/\'/g,"\\\'")} */`);
    }
    createScriptElement_open(src, isContainer,state) {
      if (src.name == 'if') {
        return(`${Array(state.depth).join('\t')}if( ${src.data}){ `);
      }
      if (src.name == 'each') {
        return(`${Array(state.depth).join('\t')}each( ${src.data}){ `);
      }
        return(`${Array(state.depth).join('\t')}text( ${src.data}) `);
    }
    createScriptElement_close(src,state) {
      return(`${Array(state.depth).join('\t')}});`);
    }
}


/***/ },

/***/ "./ReactComponentBuilder.babel.js"
/*!****************************************!*\
  !*** ./ReactComponentBuilder.babel.js ***!
  \****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ ReactComponentBuilder)
/* harmony export */ });
/* harmony import */ var _Builder_babel_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Builder.babel.js */ "./Builder.babel.js");
/***********************************************
Copyright 2016 - 2017
***********************************************/
/* v1.0.0 */



  class ReactComponentBuilder extends _Builder_babel_js__WEBPACK_IMPORTED_MODULE_0__["default"]{
    /**コンストラクタ **/
    constructor(options) {
      super(options);
      var self = this;
      this.elements = options.elements||{};
      this.elementNames = options.elementNames||[];//webcomponentの一覧
      this.attributeDelimiter =",";
    }
    cssToJson(css){
      var style = new CSSOM.CSSStyleDeclaration();
      style.cssText=css;
      var ret = {};
      for(var i=0;i<style.length;i++){
        ret[style[i].replace(/\-/g, '')]= style[style[i]];
      }
      return JSON.stringify(ret);
    }
    toUpperFirstLetter(str) {
      return str.split('-').map(function(block){
        return block.charAt(0).toUpperCase() + block.substring(1);
      }).join('');
    }
    createAttribute(key,attributes) {
      if(attributes.length === 0) {
        // htmlparser は value="" も disabled のような値のない属性も空配列で返す。
        return key === 'value' ? "'value':''" : `'${key}':true`;
      }
      key=(key=="class")?"className":key;
      return(`'${key}':${attributes.join('+')}`);
    }
    createAttribute_text(key, attribute,state) {
      if(key=="style"){
         return(`${this.cssToJson(attribute.data)}`);
      }else return(`'${attribute.data.replace(/\'/g, '\\\'')}'`);
    }
    createAttribute_script(key, attribute,state) {
      return(`${attribute.data}`);
    }


    nexttype(_src){
            if(_src.nextSibling==null) return false;
            if(_src.nextSibling.type!="comment") return true
            return this.nexttype(_src.nextSibling);
    }

    createTagElement_open(src, attributes, isContainer,state) {
      //tagかwebcomponentか判断する
      // Judge whether it is tag or webcomponent
      //タグ名にハイフンが含まれていたらwebcomponent
      // webcomponent if the tag name contains a '-'
      //タグ名の1文字目が大文字ならwebcomponent
      //elementNamesに登録されていたらwebcomponent
      // webcomponent if registered in elementNames
      var tagName= ( ~src.name.indexOf('-') || src.name.charAt(0)==src.name.charAt(0).toUpperCase() || this.elementNames.indexOf(src.name.toLowerCase()) >= 0)? this.toUpperFirstLetter(src.name):`'${src.name}'`;
      return(`${Array(state.depth).join('\t')}React.createElement(${tagName},${attributes?'{'+attributes+'}':'null'}${isContainer?',':(this.nexttype(src))?'),':')'}`);
    }
    createTagElement_close(src,state) {
      return(`${Array(state.depth).join('\t')})${(this.nexttype(src))?',':''}`);
    }
    createTextElement(src,state) {
      return(`${Array(state.depth).join('\t')}'${src.data.replace(/[\n\r]/g,"").replace(/\'/g,"\\\'")}'${(state.nodes.length>state.nodes.pos)?',':''}`);
    }
    createCommentElement(src,state) {
      return(`${Array(state.depth).join('\t')}/* ${src.data.replace(/\n/g,"").replace(/\'/g,"\\\'")} */`);
    }
    createScriptElement_open(src, isContainer,state) {


      if (src.name == 'map') {
        return(`${Array(state.depth).join('\t')}(${src.data}).map(function(element, index, array) { return [ `);
      }
      if (src.name == 'if') {
        return(`${Array(state.depth).join('\t')}( ${src.data})?[ `);
      }
      if (src.name == 'each') {
        return(`${Array(state.depth).join('\t')}each( ${src.data}){ `);
      }
      return(`${Array(state.depth).join('\t')}${src.data}${(state.nodes.length>state.nodes.pos)?',':''}`);
    }
    createScriptElement_close(src,state) {

      if (src.name == 'map') {
        return(`${Array(state.depth).join('\t')}]}),`);
      }
      if (src.name == 'if') {
        return(`${Array(state.depth).join('\t')}]:[],`);
      }

      return(`${Array(state.depth).join('\t')}});`);
    }
    getResult(arg) {
      //windowオブジェクトにメソッドを追加するコードを生成
      //Generate code to add a method to the window object
      return(`
class ${this.toUpperFirstLetter(arg.elementName)} extends React.Component{
  render(){
    return ${this.getNodes().trim()}
  }
${arg.script?''+arg.script.data:''}
};`);
    }
  }


/***/ },

/***/ "./ReactRootComponentBuilder.babel.js"
/*!********************************************!*\
  !*** ./ReactRootComponentBuilder.babel.js ***!
  \********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ ReactRootComponentBuilder)
/* harmony export */ });
/* harmony import */ var _Builder_babel_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Builder.babel.js */ "./Builder.babel.js");
/***********************************************
Copyright 2016 - 2017
***********************************************/
/* v1.0.0 */



  class ReactRootComponentBuilder extends _Builder_babel_js__WEBPACK_IMPORTED_MODULE_0__["default"]{
    /**コンストラクタ
     例：
      new ReactRootParser({ builder: ReactComponentBuilder });

   **/
   constructor(options) {
     super(options);
     var self = this;
     this.builder =options.builder;//webComponentのbuildに利用するビルダーを定義します。
     this.elementNames =[];
     this.elements ={};
     this.components ={};
   }

   /**
      beforeCompile
      各Builderを呼び出す前に1回だけ実行されます。
      このタイミングでhtml内のwebComponent定義を取得して利用可能な形式に変換します。
   **/
   beforeCompile(src){
     var customElements = src.getElementsByTagName("body");
     customElements.forEach(function(customElement){
       var elementName = "app";
       this.elementNames.push(elementName);
       this.elements[elementName] =
         {
           template:customElement?customElement.cloneElement().children:[],
           script:[]
         };
       //body配下の削除
       customElement.removeChildAll();
       //body配下に追加
       var newElement = customElement.createElement('div');
       newElement.attributes = {'id':[{
                             "type": "text",
                             "data": "app"
                           }]};
       customElement.appendChild(newElement);

     },this);
   }

   /**
      build
      webComponentをbuildします。
      コンストラクタで指定したBuilderを実行します。

   **/
   build(){
     //console.log("build: ",this.elements);
     for (var elementName in this.elements) {
       //console.log("build element: " , elementName, this.elements[elementName]);

       var reactComponentBuilder = new this.builder({elements:this.elements,elementNames:this.elementNames});
       var _compiler = new Compiler([reactComponentBuilder],{});
       var compileData =_compiler.compile(this.elements[elementName].template[0]);
       this.components[elementName]=reactComponentBuilder.getResult({'elementName':elementName,'script':this.elements[elementName].script[0]});
       // console.log("this.components[elementName]:"+this.components[elementName]);
     };
   }
   /**
      getResult
      生成結果返却メソッド
    **/
   getResult(arg) {
     var result = [];
     for (var elementName in this.components) {
       result.push(this.components[elementName]);
     }
     return result.join('\t');
   }
 }


/***/ },

/***/ "./WebComponentParser.babel.js"
/*!*************************************!*\
  !*** ./WebComponentParser.babel.js ***!
  \*************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ WebComponentParser)
/* harmony export */ });
/* harmony import */ var _Builder_babel_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Builder.babel.js */ "./Builder.babel.js");
/***********************************************
Copyright 2016 - 2016
***********************************************/
/* v1.0.0 */



  class WebComponentParser extends _Builder_babel_js__WEBPACK_IMPORTED_MODULE_0__["default"]{
    /**コンストラクタ
      例：
       new WebComponentParser({ builder: ReactComponentBuilder });

    **/
    constructor(options) {
      super(options);
      var self = this;
      this.builder =options.builder;//webComponentのbuildに利用するビルダーを定義します。
      this.elementNames =[];
      this.elements ={};
      this.components ={};
    }

    /**
       beforeCompile
       各Builderを呼び出す前に1回だけ実行されます。
       このタイミングでhtml内のwebComponent定義を取得して利用可能な形式に変換します。
    **/
    beforeCompile(src){
      var customElements = src.getElementsByTagName("element");
      customElements.forEach(function(customElement){
        var template = customElement.getElementsByTagName("template");
        var script = customElement.getElementsByTagName("script");
        script = script.concat(customElement.getElementsByTagName("x-script"));

        var elementName = customElement.attributes.name[0].data.toLowerCase();
        this.elementNames.push(elementName);
        this.elements[elementName] =
          {
            template:template[0]?template[0].cloneElement().children:[],
            script:script[0]?script[0].cloneElement().children:[]
          };
        //console.log("element: " , elementName, this.elements[elementName]);
        //console.log("element: " , elementName, stringify(this.elements[elementName]));
        customElement.parentNode.removeChild(customElement);

      },this);
    }


    /**
       build
       webComponentをbuildします。
       コンストラクタで指定したBuilderを実行します。

    **/
    build(){
      //console.log("build: ",this.elements);
      for (var elementName in this.elements) {
        //console.log("build element: " , elementName, this.elements[elementName]);

        var reactComponentBuilder = new this.builder({elements:this.elements,elementNames:this.elementNames});
        var _compiler = new Compiler([reactComponentBuilder],{});
        var compileData =_compiler.compile(this.elements[elementName].template[0]);
        this.components[elementName]=reactComponentBuilder.getResult({'elementName':elementName,'script':this.elements[elementName].script[0]});
        //console.log("this.components[elementName]:"+this.components[elementName]);
      };
    }
    /**
       getResult
       生成結果返却メソッド
     **/
    getResult(arg) {
      var result = [];
      for (var elementName in this.components) {
        result.push(this.components[elementName]);
      }
      return result.join('\t');
    }
  }


/***/ },

/***/ "./htmlcompiler.babel.js"
/*!*******************************!*\
  !*** ./htmlcompiler.babel.js ***!
  \*******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Compiler)
/* harmony export */ });
/***********************************************
Copyright 2016 - 2016
***********************************************/
/* v1.0.0 */

  class Compiler {
    constructor(builders = [], options) {
        var self = this;
        this._builders = builders;
        this._options = options;
      }
      //**Public**//
    createAttribute(attributes,_builder) {
      var ret = [];
      Object.keys(attributes).forEach(function(attrkey) {
        //if(attributes[attrkey].length==0){
        //  node.push(_builder.createAttribute_keyonly(attrkey));
        //} else
        var node = [];
        attributes[attrkey].forEach(function(attribute) {
          if(attribute.type == 'script') {
              node.push(_builder.createAttribute_script(attrkey, attribute));
          } else {
              node.push(_builder.createAttribute_text(attrkey, attribute));
          }
        }, this);
        ret.push(_builder.createAttribute(attrkey,node));
      }, this);
      return ret.join(_builder.attributeDelimiter?_builder.attributeDelimiter:' ');
    }

    createTagElement(src,state) {
      //srcの加工を行う
      this._builders.forEach(function(_builder) {
        _builder.beforeCreateTagElement(src, src.children?true:false);
        if(src.attributes)_builder.beforeCreateAttribute(src.attributes);
      }, this);

      if (src.children && src.children.length>0) {//This is a container element
        this._builders.forEach(function(_builder) {
          var attributes = src.attributes?' '+this.createAttribute(src.attributes,_builder):'';
          _builder.addNode(_builder.createTagElement_open(src, attributes, true,state));
        }, this);

        for(var i=0,length=src.children.length;i<length;i++){
          var _src = src.children[i];
          this.createNodes(_src,{nodes:{length:length,pos:i+1},depth:state.depth});
        }

        this._builders.forEach(function(_builder) {
          _builder.addNode(_builder.createTagElement_close(src,state));
        }, this);

      } else {//This is not a container element
        this._builders.forEach(function(_builder) {
          var attributes = src.attributes?' '+this.createAttribute(src.attributes,_builder):'';
          _builder.addNode(_builder.createTagElement_open(src, attributes, false,state));
        }, this);
      }
    }

    createScriptElement(src,state) {
      //srcの加工を行う
      this._builders.forEach(function(_builder) {
        _builder.beforeCreateScriptElement(src, src.children?true:false,state);
      }, this);

      if (src.children && src.children.length>0) {//This is a container element
        this._builders.forEach(function(_builder) {
          _builder.addNode(_builder.createScriptElement_open(src, true,state));
        }, this);

        for(var i=0,length=src.children.length;i<length;i++){
          var _src = src.children[i];
          this.createNodes(_src,{nodes:{length:length,pos:i+1},depth:state.depth});
        }

        this._builders.forEach(function(_builder) {
          _builder.addNode(_builder.createScriptElement_close(src,state));
        }, this);
      } else {//This is not a container element
        this._builders.forEach(function(_builder) {
          _builder.addNode(_builder.createScriptElement_open(src, false,state));
        }, this);
      }
    }

    createNodes(src,state) {
      state.depth++;
      //srcの加工を行う
      this._builders.forEach(function(_builder) {
        _builder.beforeCreateNodes(src,state);
      }, this);

      if (src.type == 'tag') this.createTagElement(src,state);
      if (src.type == 'text')
        this._builders.forEach(function(_builder) {
          _builder.addNode(_builder.createTextElement(src,state));
        }, this);
      if (src.type == 'script')this.createScriptElement(src,state);
      if (src.type == 'comment')
        this._builders.forEach(function(_builder) {
          _builder.addNode(_builder.createCommentElement(src,state));
        }, this);
      state.depth--;
      return state;
    }

    compile(src) {
      //srcの加工を行う
      this._builders.forEach(function(_builder) {
        _builder.addNode(_builder.beforeCompile(src));
      }, this);

      var state = {nodes:{length:1,pos:1},depth:0};
      if(src instanceof Array){
        src.forEach(function(src) {
          return this.createNodes(src,state);
        }, this);
      }else{
        return this.createNodes(src,state);
      }
    }
  }


/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = (module) => {
/******/ 		const getter = module && module.__esModule ?
/******/ 			() => (module['default']) :
/******/ 			() => (module);
/******/ 		__webpack_require__.d(getter, { a: getter });
/******/ 		return getter;
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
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
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ 	};
/******/ 	
/************************************************************************/
let __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be in strict mode.
(() => {
"use strict";
/*!************************!*\
  !*** ./index.babel.js ***!
  \************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var cssom__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! cssom */ "../node_modules/cssom/build/CSSOM.js");
/* harmony import */ var cssom__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(cssom__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _htmlcompiler_babel_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./htmlcompiler.babel.js */ "./htmlcompiler.babel.js");
/* harmony import */ var _Builder_babel_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Builder.babel.js */ "./Builder.babel.js");
/* harmony import */ var _DebugBuilder_babel_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./DebugBuilder.babel.js */ "./DebugBuilder.babel.js");
/* harmony import */ var _HtmlBuilder_babel_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./HtmlBuilder.babel.js */ "./HtmlBuilder.babel.js");
/* harmony import */ var _CSSBuilder_babel_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./CSSBuilder.babel.js */ "./CSSBuilder.babel.js");
/* harmony import */ var _IncrementalDomBuilder_babel_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./IncrementalDomBuilder.babel.js */ "./IncrementalDomBuilder.babel.js");
/* harmony import */ var _ReactComponentBuilder_babel_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./ReactComponentBuilder.babel.js */ "./ReactComponentBuilder.babel.js");
/* harmony import */ var _WebComponentParser_babel_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./WebComponentParser.babel.js */ "./WebComponentParser.babel.js");
/* harmony import */ var _ReactRootComponentBuilder_babel_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./ReactRootComponentBuilder.babel.js */ "./ReactRootComponentBuilder.babel.js");

/***********************************************
Copyright 2016 - 2016
***********************************************/
/* v1.0.0 */

//http://yutapon.hatenablog.com/entry/2015/02/09/090000













if (typeof window === 'undefined') {
__webpack_require__.g.CSSOM = (cssom__WEBPACK_IMPORTED_MODULE_0___default());
__webpack_require__.g.Builder = _Builder_babel_js__WEBPACK_IMPORTED_MODULE_2__["default"];
__webpack_require__.g.DebugBuilder = _DebugBuilder_babel_js__WEBPACK_IMPORTED_MODULE_3__["default"];
__webpack_require__.g.HtmlBuilder = _HtmlBuilder_babel_js__WEBPACK_IMPORTED_MODULE_4__["default"];
__webpack_require__.g.CSSBuilder = _CSSBuilder_babel_js__WEBPACK_IMPORTED_MODULE_5__["default"];
__webpack_require__.g.Compiler = _htmlcompiler_babel_js__WEBPACK_IMPORTED_MODULE_1__["default"];
__webpack_require__.g.IncrementalDomBuilder = _IncrementalDomBuilder_babel_js__WEBPACK_IMPORTED_MODULE_6__["default"];
__webpack_require__.g.ReactComponentBuilder = _ReactComponentBuilder_babel_js__WEBPACK_IMPORTED_MODULE_7__["default"];
__webpack_require__.g.WebComponentParser = _WebComponentParser_babel_js__WEBPACK_IMPORTED_MODULE_8__["default"];
__webpack_require__.g.ReactRootComponentBuilder = _ReactRootComponentBuilder_babel_js__WEBPACK_IMPORTED_MODULE_9__["default"];
}else{
window.CSSOM = (cssom__WEBPACK_IMPORTED_MODULE_0___default());
window.Builder = _Builder_babel_js__WEBPACK_IMPORTED_MODULE_2__["default"];
window.DebugBuilder = _DebugBuilder_babel_js__WEBPACK_IMPORTED_MODULE_3__["default"];
window.HtmlBuilder = _HtmlBuilder_babel_js__WEBPACK_IMPORTED_MODULE_4__["default"];
window.CSSBuilder = _CSSBuilder_babel_js__WEBPACK_IMPORTED_MODULE_5__["default"];
window.Compiler = _htmlcompiler_babel_js__WEBPACK_IMPORTED_MODULE_1__["default"];
window.IncrementalDomBuilder = _IncrementalDomBuilder_babel_js__WEBPACK_IMPORTED_MODULE_6__["default"];
window.ReactComponentBuilder = _ReactComponentBuilder_babel_js__WEBPACK_IMPORTED_MODULE_7__["default"];
window.WebComponentParser = _WebComponentParser_babel_js__WEBPACK_IMPORTED_MODULE_8__["default"];
window.ReactRootComponentBuilder = _ReactRootComponentBuilder_babel_js__WEBPACK_IMPORTED_MODULE_9__["default"];
}

})();

module.exports = __webpack_exports__;
/******/ })()
;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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QTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTs7QUFFQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0EsRUFBRTs7QUFFRjtBQUNBO0FBQ0EsR0FBRztBQUNIOztBQUVBO0FBQ0E7QUFDQTtBQUNBOzs7QUFHQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFlBQVk7QUFDWjtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBOztBQUVBO0FBQ0E7O0FBRUEsdUJBQXVCO0FBQ3ZCO0FBQ0E7QUFDQSxJQUFJO0FBQ0o7QUFDQTtBQUNBLDJDQUEyQztBQUMzQztBQUNBLEtBQUs7QUFDTDtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOzs7QUFHQTtBQUNBOzs7OztBQUtBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7O0FBR0E7QUFDQSxXQUFXLFFBQVE7QUFDbkI7QUFDQTs7QUFFQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7O0FBRUE7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQSxxQkFBcUIsK0JBQStCOztBQUVwRDs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEtBQUs7QUFDTDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FBSztBQUNMO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxNQUFNO0FBQ047QUFDQTtBQUNBLEtBQUs7QUFDTDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FBSztBQUNMO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEtBQUs7QUFDTDtBQUNBO0FBQ0E7QUFDQTtBQUNBLEtBQUs7QUFDTDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0Esc0RBQXNEO0FBQ3REO0FBQ0E7QUFDQTtBQUNBLE1BQU07QUFDTjtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBLFNBQVM7QUFDVDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FBSztBQUNMO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEtBQUs7QUFDTDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FBSztBQUNMLDZCQUE2QjtBQUM3QjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FBSztBQUNMO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQSxPQUFPO0FBQ1A7QUFDQTtBQUNBO0FBQ0EsTUFBTTtBQUNOO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEtBQUs7QUFDTDtBQUNBO0FBQ0EsS0FBSztBQUNMO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEtBQUs7QUFDTDtBQUNBO0FBQ0E7O0FBRUEsU0FBUztBQUNUO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQSxTQUFTO0FBQ1Q7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxPQUFPO0FBQ1A7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLDhCQUE4QjtBQUM5QjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOzs7QUFHQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxXQUFXLG1DQUFtQztBQUM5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QjtBQUM5QyxtQ0FBbUMsMkVBQXlCO0FBQzVEIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vLy4uL25vZGVfbW9kdWxlcy9jc3NvbS9idWlsZC9DU1NPTS5qcyIsIndlYnBhY2s6Ly8vLi9CdWlsZGVyLmJhYmVsLmpzIiwid2VicGFjazovLy8uL0NTU0J1aWxkZXIuYmFiZWwuanMiLCJ3ZWJwYWNrOi8vLy4vRGVidWdCdWlsZGVyLmJhYmVsLmpzIiwid2VicGFjazovLy8uL0h0bWxCdWlsZGVyLmJhYmVsLmpzIiwid2VicGFjazovLy8uL0luY3JlbWVudGFsRG9tQnVpbGRlci5iYWJlbC5qcyIsIndlYnBhY2s6Ly8vLi9SZWFjdENvbXBvbmVudEJ1aWxkZXIuYmFiZWwuanMiLCJ3ZWJwYWNrOi8vLy4vUmVhY3RSb290Q29tcG9uZW50QnVpbGRlci5iYWJlbC5qcyIsIndlYnBhY2s6Ly8vLi9XZWJDb21wb25lbnRQYXJzZXIuYmFiZWwuanMiLCJ3ZWJwYWNrOi8vLy4vaHRtbGNvbXBpbGVyLmJhYmVsLmpzIiwid2VicGFjazovLy93ZWJwYWNrL2Jvb3RzdHJhcCIsIndlYnBhY2s6Ly8vd2VicGFjay9ydW50aW1lL2NvbXBhdCBnZXQgZGVmYXVsdCBleHBvcnQiLCJ3ZWJwYWNrOi8vL3dlYnBhY2svcnVudGltZS9kZWZpbmUgcHJvcGVydHkgZ2V0dGVycyIsIndlYnBhY2s6Ly8vd2VicGFjay9ydW50aW1lL2dsb2JhbCIsIndlYnBhY2s6Ly8vd2VicGFjay9ydW50aW1lL2hhc093blByb3BlcnR5IHNob3J0aGFuZCIsIndlYnBhY2s6Ly8vd2VicGFjay9ydW50aW1lL21ha2UgbmFtZXNwYWNlIG9iamVjdCIsIndlYnBhY2s6Ly8vLi9pbmRleC5iYWJlbC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIoZnVuY3Rpb24ocm9vdCkge1xuXHQndXNlIHN0cmljdCc7XG5cblx0dmFyIGV4cG9ydHM7XG5cdGlmICh0eXBlb2YobW9kdWxlKSAhPT0gJ3VuZGVmaW5lZCcgJiYgdHlwZW9mKG1vZHVsZS5leHBvcnRzKSAhPT0gJ3VuZGVmaW5lZCcpIHtcblx0ICAgIGV4cG9ydHMgPSBtb2R1bGUuZXhwb3J0cztcblx0fSBlbHNlIHtcblx0ICAgIGV4cG9ydHMgPSB7fTtcblx0ICAgIGlmIChyb290LkNTU09NKSB7XG5cdCAgICAgICAgcmV0dXJuO1xuXHQgICAgfVxuXHRcdFx0cm9vdC5DU1NPTSA9IGV4cG9ydHM7XG5cdH1cblx0dmFyIENTU09NID0gZXhwb3J0cztcbi8vLkNvbW1vbkpTXG52YXIgQ1NTT00gPSBDU1NPTXx8e307XG4vLy9Db21tb25KU1xuXG5cbi8qKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAc2VlIGh0dHA6Ly93d3cudzMub3JnL1RSL0RPTS1MZXZlbC0yLVN0eWxlL2Nzcy5odG1sI0NTUy1DU1NTdHlsZURlY2xhcmF0aW9uXG4gKi9cbkNTU09NLkNTU1N0eWxlRGVjbGFyYXRpb24gPSBmdW5jdGlvbiBDU1NTdHlsZURlY2xhcmF0aW9uKCl7XG5cdHRoaXMubGVuZ3RoID0gMDtcblx0dGhpcy5wYXJlbnRSdWxlID0gbnVsbDtcblxuXHQvLyBOT04tU1RBTkRBUkRcblx0dGhpcy5faW1wb3J0YW50cyA9IHt9O1xufTtcblxuXG5DU1NPTS5DU1NTdHlsZURlY2xhcmF0aW9uLnByb3RvdHlwZSA9IHtcblxuXHRjb25zdHJ1Y3RvcjogQ1NTT00uQ1NTU3R5bGVEZWNsYXJhdGlvbixcblxuXHQvKipcblx0ICpcblx0ICogQHBhcmFtIHtzdHJpbmd9IG5hbWVcblx0ICogQHNlZSBodHRwOi8vd3d3LnczLm9yZy9UUi9ET00tTGV2ZWwtMi1TdHlsZS9jc3MuaHRtbCNDU1MtQ1NTU3R5bGVEZWNsYXJhdGlvbi1nZXRQcm9wZXJ0eVZhbHVlXG5cdCAqIEByZXR1cm4ge3N0cmluZ30gdGhlIHZhbHVlIG9mIHRoZSBwcm9wZXJ0eSBpZiBpdCBoYXMgYmVlbiBleHBsaWNpdGx5IHNldCBmb3IgdGhpcyBkZWNsYXJhdGlvbiBibG9jay5cblx0ICogUmV0dXJucyB0aGUgZW1wdHkgc3RyaW5nIGlmIHRoZSBwcm9wZXJ0eSBoYXMgbm90IGJlZW4gc2V0LlxuXHQgKi9cblx0Z2V0UHJvcGVydHlWYWx1ZTogZnVuY3Rpb24obmFtZSkge1xuXHRcdHJldHVybiB0aGlzW25hbWVdIHx8IFwiXCI7XG5cdH0sXG5cblx0LyoqXG5cdCAqXG5cdCAqIEBwYXJhbSB7c3RyaW5nfSBuYW1lXG5cdCAqIEBwYXJhbSB7c3RyaW5nfSB2YWx1ZVxuXHQgKiBAcGFyYW0ge3N0cmluZ30gW3ByaW9yaXR5PW51bGxdIFwiaW1wb3J0YW50XCIgb3IgbnVsbFxuXHQgKiBAc2VlIGh0dHA6Ly93d3cudzMub3JnL1RSL0RPTS1MZXZlbC0yLVN0eWxlL2Nzcy5odG1sI0NTUy1DU1NTdHlsZURlY2xhcmF0aW9uLXNldFByb3BlcnR5XG5cdCAqL1xuXHRzZXRQcm9wZXJ0eTogZnVuY3Rpb24obmFtZSwgdmFsdWUsIHByaW9yaXR5KSB7XG5cdFx0aWYgKHRoaXNbbmFtZV0pIHtcblx0XHRcdC8vIFByb3BlcnR5IGFscmVhZHkgZXhpc3QuIE92ZXJ3cml0ZSBpdC5cblx0XHRcdHZhciBpbmRleCA9IEFycmF5LnByb3RvdHlwZS5pbmRleE9mLmNhbGwodGhpcywgbmFtZSk7XG5cdFx0XHRpZiAoaW5kZXggPCAwKSB7XG5cdFx0XHRcdHRoaXNbdGhpcy5sZW5ndGhdID0gbmFtZTtcblx0XHRcdFx0dGhpcy5sZW5ndGgrKztcblx0XHRcdH1cblx0XHR9IGVsc2Uge1xuXHRcdFx0Ly8gTmV3IHByb3BlcnR5LlxuXHRcdFx0dGhpc1t0aGlzLmxlbmd0aF0gPSBuYW1lO1xuXHRcdFx0dGhpcy5sZW5ndGgrKztcblx0XHR9XG5cdFx0dGhpc1tuYW1lXSA9IHZhbHVlICsgXCJcIjtcblx0XHR0aGlzLl9pbXBvcnRhbnRzW25hbWVdID0gcHJpb3JpdHk7XG5cdH0sXG5cblx0LyoqXG5cdCAqXG5cdCAqIEBwYXJhbSB7c3RyaW5nfSBuYW1lXG5cdCAqIEBzZWUgaHR0cDovL3d3dy53My5vcmcvVFIvRE9NLUxldmVsLTItU3R5bGUvY3NzLmh0bWwjQ1NTLUNTU1N0eWxlRGVjbGFyYXRpb24tcmVtb3ZlUHJvcGVydHlcblx0ICogQHJldHVybiB7c3RyaW5nfSB0aGUgdmFsdWUgb2YgdGhlIHByb3BlcnR5IGlmIGl0IGhhcyBiZWVuIGV4cGxpY2l0bHkgc2V0IGZvciB0aGlzIGRlY2xhcmF0aW9uIGJsb2NrLlxuXHQgKiBSZXR1cm5zIHRoZSBlbXB0eSBzdHJpbmcgaWYgdGhlIHByb3BlcnR5IGhhcyBub3QgYmVlbiBzZXQgb3IgdGhlIHByb3BlcnR5IG5hbWUgZG9lcyBub3QgY29ycmVzcG9uZCB0byBhIGtub3duIENTUyBwcm9wZXJ0eS5cblx0ICovXG5cdHJlbW92ZVByb3BlcnR5OiBmdW5jdGlvbihuYW1lKSB7XG5cdFx0aWYgKCEobmFtZSBpbiB0aGlzKSkge1xuXHRcdFx0cmV0dXJuIFwiXCI7XG5cdFx0fVxuXHRcdHZhciBpbmRleCA9IEFycmF5LnByb3RvdHlwZS5pbmRleE9mLmNhbGwodGhpcywgbmFtZSk7XG5cdFx0aWYgKGluZGV4IDwgMCkge1xuXHRcdFx0cmV0dXJuIFwiXCI7XG5cdFx0fVxuXHRcdHZhciBwcmV2VmFsdWUgPSB0aGlzW25hbWVdO1xuXHRcdHRoaXNbbmFtZV0gPSBcIlwiO1xuXG5cdFx0Ly8gVGhhdCdzIHdoYXQgV2ViS2l0IGFuZCBPcGVyYSBkb1xuXHRcdEFycmF5LnByb3RvdHlwZS5zcGxpY2UuY2FsbCh0aGlzLCBpbmRleCwgMSk7XG5cblx0XHQvLyBUaGF0J3Mgd2hhdCBGaXJlZm94IGRvZXNcblx0XHQvL3RoaXNbaW5kZXhdID0gXCJcIlxuXG5cdFx0cmV0dXJuIHByZXZWYWx1ZTtcblx0fSxcblxuXHRnZXRQcm9wZXJ0eUNTU1ZhbHVlOiBmdW5jdGlvbigpIHtcblx0XHQvL0ZJWE1FXG5cdH0sXG5cblx0LyoqXG5cdCAqXG5cdCAqIEBwYXJhbSB7U3RyaW5nfSBuYW1lXG5cdCAqL1xuXHRnZXRQcm9wZXJ0eVByaW9yaXR5OiBmdW5jdGlvbihuYW1lKSB7XG5cdFx0cmV0dXJuIHRoaXMuX2ltcG9ydGFudHNbbmFtZV0gfHwgXCJcIjtcblx0fSxcblxuXG5cdC8qKlxuXHQgKiAgIGVsZW1lbnQuc3R5bGUub3ZlcmZsb3cgPSBcImF1dG9cIlxuXHQgKiAgIGVsZW1lbnQuc3R5bGUuZ2V0UHJvcGVydHlTaG9ydGhhbmQoXCJvdmVyZmxvdy14XCIpXG5cdCAqICAgLT4gXCJvdmVyZmxvd1wiXG5cdCAqL1xuXHRnZXRQcm9wZXJ0eVNob3J0aGFuZDogZnVuY3Rpb24oKSB7XG5cdFx0Ly9GSVhNRVxuXHR9LFxuXG5cdGlzUHJvcGVydHlJbXBsaWNpdDogZnVuY3Rpb24oKSB7XG5cdFx0Ly9GSVhNRVxuXHR9LFxuXG5cdC8vIERvZXNuJ3Qgd29yayBpbiBJRSA8IDlcblx0Z2V0IGNzc1RleHQoKXtcblx0XHR2YXIgcHJvcGVydGllcyA9IFtdO1xuXHRcdGZvciAodmFyIGk9MCwgbGVuZ3RoPXRoaXMubGVuZ3RoOyBpIDwgbGVuZ3RoOyArK2kpIHtcblx0XHRcdHZhciBuYW1lID0gdGhpc1tpXTtcblx0XHRcdHZhciB2YWx1ZSA9IHRoaXMuZ2V0UHJvcGVydHlWYWx1ZShuYW1lKTtcblx0XHRcdHZhciBwcmlvcml0eSA9IHRoaXMuZ2V0UHJvcGVydHlQcmlvcml0eShuYW1lKTtcblx0XHRcdGlmIChwcmlvcml0eSkge1xuXHRcdFx0XHRwcmlvcml0eSA9IFwiICFcIiArIHByaW9yaXR5O1xuXHRcdFx0fVxuXHRcdFx0cHJvcGVydGllc1tpXSA9IG5hbWUgKyBcIjogXCIgKyB2YWx1ZSArIHByaW9yaXR5ICsgXCI7XCI7XG5cdFx0fVxuXHRcdHJldHVybiBwcm9wZXJ0aWVzLmpvaW4oXCIgXCIpO1xuXHR9LFxuXG5cdHNldCBjc3NUZXh0KHRleHQpe1xuXHRcdHZhciBpLCBuYW1lO1xuXHRcdGZvciAoaSA9IHRoaXMubGVuZ3RoOyBpLS07KSB7XG5cdFx0XHRuYW1lID0gdGhpc1tpXTtcblx0XHRcdHRoaXNbbmFtZV0gPSBcIlwiO1xuXHRcdH1cblx0XHRBcnJheS5wcm90b3R5cGUuc3BsaWNlLmNhbGwodGhpcywgMCwgdGhpcy5sZW5ndGgpO1xuXHRcdHRoaXMuX2ltcG9ydGFudHMgPSB7fTtcblxuXHRcdHZhciBkdW1teVJ1bGUgPSBDU1NPTS5wYXJzZSgnI2JvZ3VzeycgKyB0ZXh0ICsgJ30nKS5jc3NSdWxlc1swXS5zdHlsZTtcblx0XHR2YXIgbGVuZ3RoID0gZHVtbXlSdWxlLmxlbmd0aDtcblx0XHRmb3IgKGkgPSAwOyBpIDwgbGVuZ3RoOyArK2kpIHtcblx0XHRcdG5hbWUgPSBkdW1teVJ1bGVbaV07XG5cdFx0XHR0aGlzLnNldFByb3BlcnR5KGR1bW15UnVsZVtpXSwgZHVtbXlSdWxlLmdldFByb3BlcnR5VmFsdWUobmFtZSksIGR1bW15UnVsZS5nZXRQcm9wZXJ0eVByaW9yaXR5KG5hbWUpKTtcblx0XHR9XG5cdH1cbn07XG5cbi8vLkNvbW1vbkpTXG5leHBvcnRzLkNTU1N0eWxlRGVjbGFyYXRpb24gPSBDU1NPTS5DU1NTdHlsZURlY2xhcmF0aW9uO1xuLy8uQ29tbW9uSlNcbnZhciBDU1NPTSA9IENTU09NfHx7fTtcbi8vL0NvbW1vbkpTXG5cblxuLyoqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBzZWUgaHR0cDovL2Rldi53My5vcmcvY3Nzd2cvY3Nzb20vI3RoZS1jc3NydWxlLWludGVyZmFjZVxuICogQHNlZSBodHRwOi8vd3d3LnczLm9yZy9UUi9ET00tTGV2ZWwtMi1TdHlsZS9jc3MuaHRtbCNDU1MtQ1NTUnVsZVxuICovXG5DU1NPTS5DU1NSdWxlID0gZnVuY3Rpb24gQ1NTUnVsZSgpIHtcblx0dGhpcy5wYXJlbnRSdWxlID0gbnVsbDtcblx0dGhpcy5wYXJlbnRTdHlsZVNoZWV0ID0gbnVsbDtcbn07XG5cbkNTU09NLkNTU1J1bGUuVU5LTk9XTl9SVUxFID0gMDsgICAgICAgICAgICAgICAgIC8vIG9ic29sZXRlXG5DU1NPTS5DU1NSdWxlLlNUWUxFX1JVTEUgPSAxO1xuQ1NTT00uQ1NTUnVsZS5DSEFSU0VUX1JVTEUgPSAyOyAgICAgICAgICAgICAgICAgLy8gb2Jzb2xldGVcbkNTU09NLkNTU1J1bGUuSU1QT1JUX1JVTEUgPSAzO1xuQ1NTT00uQ1NTUnVsZS5NRURJQV9SVUxFID0gNDtcbkNTU09NLkNTU1J1bGUuRk9OVF9GQUNFX1JVTEUgPSA1O1xuQ1NTT00uQ1NTUnVsZS5QQUdFX1JVTEUgPSA2O1xuQ1NTT00uQ1NTUnVsZS5LRVlGUkFNRVNfUlVMRSA9IDc7XG5DU1NPTS5DU1NSdWxlLktFWUZSQU1FX1JVTEUgPSA4O1xuQ1NTT00uQ1NTUnVsZS5NQVJHSU5fUlVMRSA9IDk7XG5DU1NPTS5DU1NSdWxlLk5BTUVTUEFDRV9SVUxFID0gMTA7XG5DU1NPTS5DU1NSdWxlLkNPVU5URVJfU1RZTEVfUlVMRSA9IDExO1xuQ1NTT00uQ1NTUnVsZS5TVVBQT1JUU19SVUxFID0gMTI7XG5DU1NPTS5DU1NSdWxlLkRPQ1VNRU5UX1JVTEUgPSAxMztcbkNTU09NLkNTU1J1bGUuRk9OVF9GRUFUVVJFX1ZBTFVFU19SVUxFID0gMTQ7XG5DU1NPTS5DU1NSdWxlLlZJRVdQT1JUX1JVTEUgPSAxNTtcbkNTU09NLkNTU1J1bGUuUkVHSU9OX1NUWUxFX1JVTEUgPSAxNjtcblxuXG5DU1NPTS5DU1NSdWxlLnByb3RvdHlwZSA9IHtcblx0Y29uc3RydWN0b3I6IENTU09NLkNTU1J1bGVcblx0Ly9GSVhNRVxufTtcblxuXG4vLy5Db21tb25KU1xuZXhwb3J0cy5DU1NSdWxlID0gQ1NTT00uQ1NTUnVsZTtcbi8vL0NvbW1vbkpTXG4vLy5Db21tb25KU1xudmFyIENTU09NID0gQ1NTT018fHt9O1xuLy8vQ29tbW9uSlNcblxuXG4vKipcbiAqIEBjb25zdHJ1Y3RvclxuICogQHNlZSBodHRwOi8vZGV2LnczLm9yZy9jc3N3Zy9jc3NvbS8jY3Nzc3R5bGVydWxlXG4gKiBAc2VlIGh0dHA6Ly93d3cudzMub3JnL1RSL0RPTS1MZXZlbC0yLVN0eWxlL2Nzcy5odG1sI0NTUy1DU1NTdHlsZVJ1bGVcbiAqL1xuQ1NTT00uQ1NTU3R5bGVSdWxlID0gZnVuY3Rpb24gQ1NTU3R5bGVSdWxlKCkge1xuXHRDU1NPTS5DU1NSdWxlLmNhbGwodGhpcyk7XG5cdHRoaXMuc2VsZWN0b3JUZXh0ID0gXCJcIjtcblx0dGhpcy5zdHlsZSA9IG5ldyBDU1NPTS5DU1NTdHlsZURlY2xhcmF0aW9uKCk7XG5cdHRoaXMuc3R5bGUucGFyZW50UnVsZSA9IHRoaXM7XG59O1xuXG5DU1NPTS5DU1NTdHlsZVJ1bGUucHJvdG90eXBlID0gbmV3IENTU09NLkNTU1J1bGUoKTtcbkNTU09NLkNTU1N0eWxlUnVsZS5wcm90b3R5cGUuY29uc3RydWN0b3IgPSBDU1NPTS5DU1NTdHlsZVJ1bGU7XG5DU1NPTS5DU1NTdHlsZVJ1bGUucHJvdG90eXBlLnR5cGUgPSAxO1xuXG5PYmplY3QuZGVmaW5lUHJvcGVydHkoQ1NTT00uQ1NTU3R5bGVSdWxlLnByb3RvdHlwZSwgXCJjc3NUZXh0XCIsIHtcblx0Z2V0OiBmdW5jdGlvbigpIHtcblx0XHR2YXIgdGV4dDtcblx0XHRpZiAodGhpcy5zZWxlY3RvclRleHQpIHtcblx0XHRcdHRleHQgPSB0aGlzLnNlbGVjdG9yVGV4dCArIFwiIHtcIiArIHRoaXMuc3R5bGUuY3NzVGV4dCArIFwifVwiO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHR0ZXh0ID0gXCJcIjtcblx0XHR9XG5cdFx0cmV0dXJuIHRleHQ7XG5cdH0sXG5cdHNldDogZnVuY3Rpb24oY3NzVGV4dCkge1xuXHRcdHZhciBydWxlID0gQ1NTT00uQ1NTU3R5bGVSdWxlLnBhcnNlKGNzc1RleHQpO1xuXHRcdHRoaXMuc3R5bGUgPSBydWxlLnN0eWxlO1xuXHRcdHRoaXMuc2VsZWN0b3JUZXh0ID0gcnVsZS5zZWxlY3RvclRleHQ7XG5cdH1cbn0pO1xuXG5cbi8qKlxuICogTk9OLVNUQU5EQVJEXG4gKiBsaWdodHdlaWdodCB2ZXJzaW9uIG9mIHBhcnNlLmpzLlxuICogQHBhcmFtIHtzdHJpbmd9IHJ1bGVUZXh0XG4gKiBAcmV0dXJuIENTU1N0eWxlUnVsZVxuICovXG5DU1NPTS5DU1NTdHlsZVJ1bGUucGFyc2UgPSBmdW5jdGlvbihydWxlVGV4dCkge1xuXHR2YXIgaSA9IDA7XG5cdHZhciBzdGF0ZSA9IFwic2VsZWN0b3JcIjtcblx0dmFyIGluZGV4O1xuXHR2YXIgaiA9IGk7XG5cdHZhciBidWZmZXIgPSBcIlwiO1xuXG5cdHZhciBTSUdOSUZJQ0FOVF9XSElURVNQQUNFID0ge1xuXHRcdFwic2VsZWN0b3JcIjogdHJ1ZSxcblx0XHRcInZhbHVlXCI6IHRydWVcblx0fTtcblxuXHR2YXIgc3R5bGVSdWxlID0gbmV3IENTU09NLkNTU1N0eWxlUnVsZSgpO1xuXHR2YXIgbmFtZSwgcHJpb3JpdHk9XCJcIjtcblxuXHRmb3IgKHZhciBjaGFyYWN0ZXI7IChjaGFyYWN0ZXIgPSBydWxlVGV4dC5jaGFyQXQoaSkpOyBpKyspIHtcblxuXHRcdHN3aXRjaCAoY2hhcmFjdGVyKSB7XG5cblx0XHRjYXNlIFwiIFwiOlxuXHRcdGNhc2UgXCJcXHRcIjpcblx0XHRjYXNlIFwiXFxyXCI6XG5cdFx0Y2FzZSBcIlxcblwiOlxuXHRcdGNhc2UgXCJcXGZcIjpcblx0XHRcdGlmIChTSUdOSUZJQ0FOVF9XSElURVNQQUNFW3N0YXRlXSkge1xuXHRcdFx0XHQvLyBTcXVhc2ggMiBvciBtb3JlIHdoaXRlLXNwYWNlcyBpbiB0aGUgcm93IGludG8gMVxuXHRcdFx0XHRzd2l0Y2ggKHJ1bGVUZXh0LmNoYXJBdChpIC0gMSkpIHtcblx0XHRcdFx0XHRjYXNlIFwiIFwiOlxuXHRcdFx0XHRcdGNhc2UgXCJcXHRcIjpcblx0XHRcdFx0XHRjYXNlIFwiXFxyXCI6XG5cdFx0XHRcdFx0Y2FzZSBcIlxcblwiOlxuXHRcdFx0XHRcdGNhc2UgXCJcXGZcIjpcblx0XHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRcdGRlZmF1bHQ6XG5cdFx0XHRcdFx0XHRidWZmZXIgKz0gXCIgXCI7XG5cdFx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdFx0YnJlYWs7XG5cblx0XHQvLyBTdHJpbmdcblx0XHRjYXNlICdcIic6XG5cdFx0XHRqID0gaSArIDE7XG5cdFx0XHRpbmRleCA9IHJ1bGVUZXh0LmluZGV4T2YoJ1wiJywgaikgKyAxO1xuXHRcdFx0aWYgKCFpbmRleCkge1xuXHRcdFx0XHR0aHJvdyAnXCIgaXMgbWlzc2luZyc7XG5cdFx0XHR9XG5cdFx0XHRidWZmZXIgKz0gcnVsZVRleHQuc2xpY2UoaSwgaW5kZXgpO1xuXHRcdFx0aSA9IGluZGV4IC0gMTtcblx0XHRcdGJyZWFrO1xuXG5cdFx0Y2FzZSBcIidcIjpcblx0XHRcdGogPSBpICsgMTtcblx0XHRcdGluZGV4ID0gcnVsZVRleHQuaW5kZXhPZihcIidcIiwgaikgKyAxO1xuXHRcdFx0aWYgKCFpbmRleCkge1xuXHRcdFx0XHR0aHJvdyBcIicgaXMgbWlzc2luZ1wiO1xuXHRcdFx0fVxuXHRcdFx0YnVmZmVyICs9IHJ1bGVUZXh0LnNsaWNlKGksIGluZGV4KTtcblx0XHRcdGkgPSBpbmRleCAtIDE7XG5cdFx0XHRicmVhaztcblxuXHRcdC8vIENvbW1lbnRcblx0XHRjYXNlIFwiL1wiOlxuXHRcdFx0aWYgKHJ1bGVUZXh0LmNoYXJBdChpICsgMSkgPT09IFwiKlwiKSB7XG5cdFx0XHRcdGkgKz0gMjtcblx0XHRcdFx0aW5kZXggPSBydWxlVGV4dC5pbmRleE9mKFwiKi9cIiwgaSk7XG5cdFx0XHRcdGlmIChpbmRleCA9PT0gLTEpIHtcblx0XHRcdFx0XHR0aHJvdyBuZXcgU3ludGF4RXJyb3IoXCJNaXNzaW5nICovXCIpO1xuXHRcdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRcdGkgPSBpbmRleCArIDE7XG5cdFx0XHRcdH1cblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdGJ1ZmZlciArPSBjaGFyYWN0ZXI7XG5cdFx0XHR9XG5cdFx0XHRicmVhaztcblxuXHRcdGNhc2UgXCJ7XCI6XG5cdFx0XHRpZiAoc3RhdGUgPT09IFwic2VsZWN0b3JcIikge1xuXHRcdFx0XHRzdHlsZVJ1bGUuc2VsZWN0b3JUZXh0ID0gYnVmZmVyLnRyaW0oKTtcblx0XHRcdFx0YnVmZmVyID0gXCJcIjtcblx0XHRcdFx0c3RhdGUgPSBcIm5hbWVcIjtcblx0XHRcdH1cblx0XHRcdGJyZWFrO1xuXG5cdFx0Y2FzZSBcIjpcIjpcblx0XHRcdGlmIChzdGF0ZSA9PT0gXCJuYW1lXCIpIHtcblx0XHRcdFx0bmFtZSA9IGJ1ZmZlci50cmltKCk7XG5cdFx0XHRcdGJ1ZmZlciA9IFwiXCI7XG5cdFx0XHRcdHN0YXRlID0gXCJ2YWx1ZVwiO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0YnVmZmVyICs9IGNoYXJhY3Rlcjtcblx0XHRcdH1cblx0XHRcdGJyZWFrO1xuXG5cdFx0Y2FzZSBcIiFcIjpcblx0XHRcdGlmIChzdGF0ZSA9PT0gXCJ2YWx1ZVwiICYmIHJ1bGVUZXh0LmluZGV4T2YoXCIhaW1wb3J0YW50XCIsIGkpID09PSBpKSB7XG5cdFx0XHRcdHByaW9yaXR5ID0gXCJpbXBvcnRhbnRcIjtcblx0XHRcdFx0aSArPSBcImltcG9ydGFudFwiLmxlbmd0aDtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdGJ1ZmZlciArPSBjaGFyYWN0ZXI7XG5cdFx0XHR9XG5cdFx0XHRicmVhaztcblxuXHRcdGNhc2UgXCI7XCI6XG5cdFx0XHRpZiAoc3RhdGUgPT09IFwidmFsdWVcIikge1xuXHRcdFx0XHRzdHlsZVJ1bGUuc3R5bGUuc2V0UHJvcGVydHkobmFtZSwgYnVmZmVyLnRyaW0oKSwgcHJpb3JpdHkpO1xuXHRcdFx0XHRwcmlvcml0eSA9IFwiXCI7XG5cdFx0XHRcdGJ1ZmZlciA9IFwiXCI7XG5cdFx0XHRcdHN0YXRlID0gXCJuYW1lXCI7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRidWZmZXIgKz0gY2hhcmFjdGVyO1xuXHRcdFx0fVxuXHRcdFx0YnJlYWs7XG5cblx0XHRjYXNlIFwifVwiOlxuXHRcdFx0aWYgKHN0YXRlID09PSBcInZhbHVlXCIpIHtcblx0XHRcdFx0c3R5bGVSdWxlLnN0eWxlLnNldFByb3BlcnR5KG5hbWUsIGJ1ZmZlci50cmltKCksIHByaW9yaXR5KTtcblx0XHRcdFx0cHJpb3JpdHkgPSBcIlwiO1xuXHRcdFx0XHRidWZmZXIgPSBcIlwiO1xuXHRcdFx0fSBlbHNlIGlmIChzdGF0ZSA9PT0gXCJuYW1lXCIpIHtcblx0XHRcdFx0YnJlYWs7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRidWZmZXIgKz0gY2hhcmFjdGVyO1xuXHRcdFx0fVxuXHRcdFx0c3RhdGUgPSBcInNlbGVjdG9yXCI7XG5cdFx0XHRicmVhaztcblxuXHRcdGRlZmF1bHQ6XG5cdFx0XHRidWZmZXIgKz0gY2hhcmFjdGVyO1xuXHRcdFx0YnJlYWs7XG5cblx0XHR9XG5cdH1cblxuXHRyZXR1cm4gc3R5bGVSdWxlO1xuXG59O1xuXG5cbi8vLkNvbW1vbkpTXG5leHBvcnRzLkNTU1N0eWxlUnVsZSA9IENTU09NLkNTU1N0eWxlUnVsZTtcbi8vL0NvbW1vbkpTXG4vLy5Db21tb25KU1xudmFyIENTU09NID0gQ1NTT018fHt9O1xuLy8vQ29tbW9uSlNcblxuXG4vKipcbiAqIEBjb25zdHJ1Y3RvclxuICogQHNlZSBodHRwOi8vZGV2LnczLm9yZy9jc3N3Zy9jc3NvbS8jdGhlLW1lZGlhbGlzdC1pbnRlcmZhY2VcbiAqL1xuQ1NTT00uTWVkaWFMaXN0ID0gZnVuY3Rpb24gTWVkaWFMaXN0KCl7XG5cdHRoaXMubGVuZ3RoID0gMDtcbn07XG5cbkNTU09NLk1lZGlhTGlzdC5wcm90b3R5cGUgPSB7XG5cblx0Y29uc3RydWN0b3I6IENTU09NLk1lZGlhTGlzdCxcblxuXHQvKipcblx0ICogQHJldHVybiB7c3RyaW5nfVxuXHQgKi9cblx0Z2V0IG1lZGlhVGV4dCgpIHtcblx0XHRyZXR1cm4gQXJyYXkucHJvdG90eXBlLmpvaW4uY2FsbCh0aGlzLCBcIiwgXCIpO1xuXHR9LFxuXG5cdC8qKlxuXHQgKiBAcGFyYW0ge3N0cmluZ30gdmFsdWVcblx0ICovXG5cdHNldCBtZWRpYVRleHQodmFsdWUpIHtcblx0XHR2YXIgdmFsdWVzID0gdmFsdWUuc3BsaXQoXCIsXCIpO1xuXHRcdHZhciBsZW5ndGggPSB0aGlzLmxlbmd0aCA9IHZhbHVlcy5sZW5ndGg7XG5cdFx0Zm9yICh2YXIgaT0wOyBpPGxlbmd0aDsgaSsrKSB7XG5cdFx0XHR0aGlzW2ldID0gdmFsdWVzW2ldLnRyaW0oKTtcblx0XHR9XG5cdH0sXG5cblx0LyoqXG5cdCAqIEBwYXJhbSB7c3RyaW5nfSBtZWRpdW1cblx0ICovXG5cdGFwcGVuZE1lZGl1bTogZnVuY3Rpb24obWVkaXVtKSB7XG5cdFx0aWYgKEFycmF5LnByb3RvdHlwZS5pbmRleE9mLmNhbGwodGhpcywgbWVkaXVtKSA9PT0gLTEpIHtcblx0XHRcdHRoaXNbdGhpcy5sZW5ndGhdID0gbWVkaXVtO1xuXHRcdFx0dGhpcy5sZW5ndGgrKztcblx0XHR9XG5cdH0sXG5cblx0LyoqXG5cdCAqIEBwYXJhbSB7c3RyaW5nfSBtZWRpdW1cblx0ICovXG5cdGRlbGV0ZU1lZGl1bTogZnVuY3Rpb24obWVkaXVtKSB7XG5cdFx0dmFyIGluZGV4ID0gQXJyYXkucHJvdG90eXBlLmluZGV4T2YuY2FsbCh0aGlzLCBtZWRpdW0pO1xuXHRcdGlmIChpbmRleCAhPT0gLTEpIHtcblx0XHRcdEFycmF5LnByb3RvdHlwZS5zcGxpY2UuY2FsbCh0aGlzLCBpbmRleCwgMSk7XG5cdFx0fVxuXHR9XG5cbn07XG5cblxuLy8uQ29tbW9uSlNcbmV4cG9ydHMuTWVkaWFMaXN0ID0gQ1NTT00uTWVkaWFMaXN0O1xuLy8vQ29tbW9uSlNcbi8vLkNvbW1vbkpTXG52YXIgQ1NTT00gPSBDU1NPTXx8e307XG4vLy9Db21tb25KU1xuXG5cbi8qKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAc2VlIGh0dHA6Ly9kZXYudzMub3JnL2Nzc3dnL2Nzc29tLyNjc3NtZWRpYXJ1bGVcbiAqIEBzZWUgaHR0cDovL3d3dy53My5vcmcvVFIvRE9NLUxldmVsLTItU3R5bGUvY3NzLmh0bWwjQ1NTLUNTU01lZGlhUnVsZVxuICovXG5DU1NPTS5DU1NNZWRpYVJ1bGUgPSBmdW5jdGlvbiBDU1NNZWRpYVJ1bGUoKSB7XG5cdENTU09NLkNTU1J1bGUuY2FsbCh0aGlzKTtcblx0dGhpcy5tZWRpYSA9IG5ldyBDU1NPTS5NZWRpYUxpc3QoKTtcblx0dGhpcy5jc3NSdWxlcyA9IFtdO1xufTtcblxuQ1NTT00uQ1NTTWVkaWFSdWxlLnByb3RvdHlwZSA9IG5ldyBDU1NPTS5DU1NSdWxlKCk7XG5DU1NPTS5DU1NNZWRpYVJ1bGUucHJvdG90eXBlLmNvbnN0cnVjdG9yID0gQ1NTT00uQ1NTTWVkaWFSdWxlO1xuQ1NTT00uQ1NTTWVkaWFSdWxlLnByb3RvdHlwZS50eXBlID0gNDtcbi8vRklYTUVcbi8vQ1NTT00uQ1NTTWVkaWFSdWxlLnByb3RvdHlwZS5pbnNlcnRSdWxlID0gQ1NTU3R5bGVTaGVldC5wcm90b3R5cGUuaW5zZXJ0UnVsZTtcbi8vQ1NTT00uQ1NTTWVkaWFSdWxlLnByb3RvdHlwZS5kZWxldGVSdWxlID0gQ1NTU3R5bGVTaGVldC5wcm90b3R5cGUuZGVsZXRlUnVsZTtcblxuLy8gaHR0cDovL29wZW5zb3VyY2UuYXBwbGUuY29tL3NvdXJjZS9XZWJDb3JlL1dlYkNvcmUtNjU4LjI4L2Nzcy9DU1NNZWRpYVJ1bGUuY3BwXG5PYmplY3QuZGVmaW5lUHJvcGVydHkoQ1NTT00uQ1NTTWVkaWFSdWxlLnByb3RvdHlwZSwgXCJjc3NUZXh0XCIsIHtcbiAgZ2V0OiBmdW5jdGlvbigpIHtcbiAgICB2YXIgY3NzVGV4dHMgPSBbXTtcbiAgICBmb3IgKHZhciBpPTAsIGxlbmd0aD10aGlzLmNzc1J1bGVzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBjc3NUZXh0cy5wdXNoKHRoaXMuY3NzUnVsZXNbaV0uY3NzVGV4dCk7XG4gICAgfVxuICAgIHJldHVybiBcIkBtZWRpYSBcIiArIHRoaXMubWVkaWEubWVkaWFUZXh0ICsgXCIge1wiICsgY3NzVGV4dHMuam9pbihcIlwiKSArIFwifVwiO1xuICB9XG59KTtcblxuXG4vLy5Db21tb25KU1xuZXhwb3J0cy5DU1NNZWRpYVJ1bGUgPSBDU1NPTS5DU1NNZWRpYVJ1bGU7XG4vLy9Db21tb25KU1xuLy8uQ29tbW9uSlNcbnZhciBDU1NPTSA9IENTU09NfHx7fTtcbi8vL0NvbW1vbkpTXG5cblxuLyoqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBzZWUgaHR0cDovL2Rldi53My5vcmcvY3Nzd2cvY3Nzb20vI2Nzc2ltcG9ydHJ1bGVcbiAqIEBzZWUgaHR0cDovL3d3dy53My5vcmcvVFIvRE9NLUxldmVsLTItU3R5bGUvY3NzLmh0bWwjQ1NTLUNTU0ltcG9ydFJ1bGVcbiAqL1xuQ1NTT00uQ1NTSW1wb3J0UnVsZSA9IGZ1bmN0aW9uIENTU0ltcG9ydFJ1bGUoKSB7XG5cdENTU09NLkNTU1J1bGUuY2FsbCh0aGlzKTtcblx0dGhpcy5ocmVmID0gXCJcIjtcblx0dGhpcy5tZWRpYSA9IG5ldyBDU1NPTS5NZWRpYUxpc3QoKTtcblx0dGhpcy5zdHlsZVNoZWV0ID0gbmV3IENTU09NLkNTU1N0eWxlU2hlZXQoKTtcbn07XG5cbkNTU09NLkNTU0ltcG9ydFJ1bGUucHJvdG90eXBlID0gbmV3IENTU09NLkNTU1J1bGUoKTtcbkNTU09NLkNTU0ltcG9ydFJ1bGUucHJvdG90eXBlLmNvbnN0cnVjdG9yID0gQ1NTT00uQ1NTSW1wb3J0UnVsZTtcbkNTU09NLkNTU0ltcG9ydFJ1bGUucHJvdG90eXBlLnR5cGUgPSAzO1xuXG5PYmplY3QuZGVmaW5lUHJvcGVydHkoQ1NTT00uQ1NTSW1wb3J0UnVsZS5wcm90b3R5cGUsIFwiY3NzVGV4dFwiLCB7XG4gIGdldDogZnVuY3Rpb24oKSB7XG4gICAgdmFyIG1lZGlhVGV4dCA9IHRoaXMubWVkaWEubWVkaWFUZXh0O1xuICAgIHJldHVybiBcIkBpbXBvcnQgdXJsKFwiICsgdGhpcy5ocmVmICsgXCIpXCIgKyAobWVkaWFUZXh0ID8gXCIgXCIgKyBtZWRpYVRleHQgOiBcIlwiKSArIFwiO1wiO1xuICB9LFxuICBzZXQ6IGZ1bmN0aW9uKGNzc1RleHQpIHtcbiAgICB2YXIgaSA9IDA7XG5cbiAgICAvKipcbiAgICAgKiBAaW1wb3J0IHVybChwYXJ0aWFsLmNzcykgc2NyZWVuLCBoYW5kaGVsZDtcbiAgICAgKiAgICAgICAgfHwgICAgICAgICAgICAgICB8XG4gICAgICogICAgICAgIGFmdGVyLWltcG9ydCAgICAgbWVkaWFcbiAgICAgKiAgICAgICAgIHxcbiAgICAgKiAgICAgICAgIHVybFxuICAgICAqL1xuICAgIHZhciBzdGF0ZSA9ICcnO1xuXG4gICAgdmFyIGJ1ZmZlciA9ICcnO1xuICAgIHZhciBpbmRleDtcbiAgICBmb3IgKHZhciBjaGFyYWN0ZXI7IChjaGFyYWN0ZXIgPSBjc3NUZXh0LmNoYXJBdChpKSk7IGkrKykge1xuXG4gICAgICBzd2l0Y2ggKGNoYXJhY3Rlcikge1xuICAgICAgICBjYXNlICcgJzpcbiAgICAgICAgY2FzZSAnXFx0JzpcbiAgICAgICAgY2FzZSAnXFxyJzpcbiAgICAgICAgY2FzZSAnXFxuJzpcbiAgICAgICAgY2FzZSAnXFxmJzpcbiAgICAgICAgICBpZiAoc3RhdGUgPT09ICdhZnRlci1pbXBvcnQnKSB7XG4gICAgICAgICAgICBzdGF0ZSA9ICd1cmwnO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBidWZmZXIgKz0gY2hhcmFjdGVyO1xuICAgICAgICAgIH1cbiAgICAgICAgICBicmVhaztcblxuICAgICAgICBjYXNlICdAJzpcbiAgICAgICAgICBpZiAoIXN0YXRlICYmIGNzc1RleHQuaW5kZXhPZignQGltcG9ydCcsIGkpID09PSBpKSB7XG4gICAgICAgICAgICBzdGF0ZSA9ICdhZnRlci1pbXBvcnQnO1xuICAgICAgICAgICAgaSArPSAnaW1wb3J0Jy5sZW5ndGg7XG4gICAgICAgICAgICBidWZmZXIgPSAnJztcbiAgICAgICAgICB9XG4gICAgICAgICAgYnJlYWs7XG5cbiAgICAgICAgY2FzZSAndSc6XG4gICAgICAgICAgaWYgKHN0YXRlID09PSAndXJsJyAmJiBjc3NUZXh0LmluZGV4T2YoJ3VybCgnLCBpKSA9PT0gaSkge1xuICAgICAgICAgICAgaW5kZXggPSBjc3NUZXh0LmluZGV4T2YoJyknLCBpICsgMSk7XG4gICAgICAgICAgICBpZiAoaW5kZXggPT09IC0xKSB7XG4gICAgICAgICAgICAgIHRocm93IGkgKyAnOiBcIilcIiBub3QgZm91bmQnO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaSArPSAndXJsKCcubGVuZ3RoO1xuICAgICAgICAgICAgdmFyIHVybCA9IGNzc1RleHQuc2xpY2UoaSwgaW5kZXgpO1xuICAgICAgICAgICAgaWYgKHVybFswXSA9PT0gdXJsW3VybC5sZW5ndGggLSAxXSkge1xuICAgICAgICAgICAgICBpZiAodXJsWzBdID09PSAnXCInIHx8IHVybFswXSA9PT0gXCInXCIpIHtcbiAgICAgICAgICAgICAgICB1cmwgPSB1cmwuc2xpY2UoMSwgLTEpO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICB0aGlzLmhyZWYgPSB1cmw7XG4gICAgICAgICAgICBpID0gaW5kZXg7XG4gICAgICAgICAgICBzdGF0ZSA9ICdtZWRpYSc7XG4gICAgICAgICAgfVxuICAgICAgICAgIGJyZWFrO1xuXG4gICAgICAgIGNhc2UgJ1wiJzpcbiAgICAgICAgICBpZiAoc3RhdGUgPT09ICd1cmwnKSB7XG4gICAgICAgICAgICBpbmRleCA9IGNzc1RleHQuaW5kZXhPZignXCInLCBpICsgMSk7XG4gICAgICAgICAgICBpZiAoIWluZGV4KSB7XG4gICAgICAgICAgICAgIHRocm93IGkgKyBcIjogJ1xcXCInIG5vdCBmb3VuZFwiO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgdGhpcy5ocmVmID0gY3NzVGV4dC5zbGljZShpICsgMSwgaW5kZXgpO1xuICAgICAgICAgICAgaSA9IGluZGV4O1xuICAgICAgICAgICAgc3RhdGUgPSAnbWVkaWEnO1xuICAgICAgICAgIH1cbiAgICAgICAgICBicmVhaztcblxuICAgICAgICBjYXNlIFwiJ1wiOlxuICAgICAgICAgIGlmIChzdGF0ZSA9PT0gJ3VybCcpIHtcbiAgICAgICAgICAgIGluZGV4ID0gY3NzVGV4dC5pbmRleE9mKFwiJ1wiLCBpICsgMSk7XG4gICAgICAgICAgICBpZiAoIWluZGV4KSB7XG4gICAgICAgICAgICAgIHRocm93IGkgKyAnOiBcIlxcJ1wiIG5vdCBmb3VuZCc7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICB0aGlzLmhyZWYgPSBjc3NUZXh0LnNsaWNlKGkgKyAxLCBpbmRleCk7XG4gICAgICAgICAgICBpID0gaW5kZXg7XG4gICAgICAgICAgICBzdGF0ZSA9ICdtZWRpYSc7XG4gICAgICAgICAgfVxuICAgICAgICAgIGJyZWFrO1xuXG4gICAgICAgIGNhc2UgJzsnOlxuICAgICAgICAgIGlmIChzdGF0ZSA9PT0gJ21lZGlhJykge1xuICAgICAgICAgICAgaWYgKGJ1ZmZlcikge1xuICAgICAgICAgICAgICB0aGlzLm1lZGlhLm1lZGlhVGV4dCA9IGJ1ZmZlci50cmltKCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICAgIGJyZWFrO1xuXG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgaWYgKHN0YXRlID09PSAnbWVkaWEnKSB7XG4gICAgICAgICAgICBidWZmZXIgKz0gY2hhcmFjdGVyO1xuICAgICAgICAgIH1cbiAgICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICB9XG4gIH1cbn0pO1xuXG5cbi8vLkNvbW1vbkpTXG5leHBvcnRzLkNTU0ltcG9ydFJ1bGUgPSBDU1NPTS5DU1NJbXBvcnRSdWxlO1xuLy8vQ29tbW9uSlNcbi8vLkNvbW1vbkpTXG52YXIgQ1NTT00gPSBDU1NPTXx8e307XG4vLy9Db21tb25KU1xuXG5cbi8qKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAc2VlIGh0dHA6Ly9kZXYudzMub3JnL2Nzc3dnL2Nzc29tLyNjc3MtZm9udC1mYWNlLXJ1bGVcbiAqL1xuQ1NTT00uQ1NTRm9udEZhY2VSdWxlID0gZnVuY3Rpb24gQ1NTRm9udEZhY2VSdWxlKCkge1xuXHRDU1NPTS5DU1NSdWxlLmNhbGwodGhpcyk7XG5cdHRoaXMuc3R5bGUgPSBuZXcgQ1NTT00uQ1NTU3R5bGVEZWNsYXJhdGlvbigpO1xuXHR0aGlzLnN0eWxlLnBhcmVudFJ1bGUgPSB0aGlzO1xufTtcblxuQ1NTT00uQ1NTRm9udEZhY2VSdWxlLnByb3RvdHlwZSA9IG5ldyBDU1NPTS5DU1NSdWxlKCk7XG5DU1NPTS5DU1NGb250RmFjZVJ1bGUucHJvdG90eXBlLmNvbnN0cnVjdG9yID0gQ1NTT00uQ1NTRm9udEZhY2VSdWxlO1xuQ1NTT00uQ1NTRm9udEZhY2VSdWxlLnByb3RvdHlwZS50eXBlID0gNTtcbi8vRklYTUVcbi8vQ1NTT00uQ1NTRm9udEZhY2VSdWxlLnByb3RvdHlwZS5pbnNlcnRSdWxlID0gQ1NTU3R5bGVTaGVldC5wcm90b3R5cGUuaW5zZXJ0UnVsZTtcbi8vQ1NTT00uQ1NTRm9udEZhY2VSdWxlLnByb3RvdHlwZS5kZWxldGVSdWxlID0gQ1NTU3R5bGVTaGVldC5wcm90b3R5cGUuZGVsZXRlUnVsZTtcblxuLy8gaHR0cDovL3d3dy5vcGVuc291cmNlLmFwcGxlLmNvbS9zb3VyY2UvV2ViQ29yZS9XZWJDb3JlLTk1NS42Ni4xL2Nzcy9XZWJLaXRDU1NGb250RmFjZVJ1bGUuY3BwXG5PYmplY3QuZGVmaW5lUHJvcGVydHkoQ1NTT00uQ1NTRm9udEZhY2VSdWxlLnByb3RvdHlwZSwgXCJjc3NUZXh0XCIsIHtcbiAgZ2V0OiBmdW5jdGlvbigpIHtcbiAgICByZXR1cm4gXCJAZm9udC1mYWNlIHtcIiArIHRoaXMuc3R5bGUuY3NzVGV4dCArIFwifVwiO1xuICB9XG59KTtcblxuXG4vLy5Db21tb25KU1xuZXhwb3J0cy5DU1NGb250RmFjZVJ1bGUgPSBDU1NPTS5DU1NGb250RmFjZVJ1bGU7XG4vLy9Db21tb25KU1xuLy8uQ29tbW9uSlNcbnZhciBDU1NPTSA9IENTU09NfHx7fTtcbi8vL0NvbW1vbkpTXG5cblxuLyoqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBzZWUgaHR0cDovL3d3dy53My5vcmcvVFIvc2hhZG93LWRvbS8jaG9zdC1hdC1ydWxlXG4gKi9cbkNTU09NLkNTU0hvc3RSdWxlID0gZnVuY3Rpb24gQ1NTSG9zdFJ1bGUoKSB7XG5cdENTU09NLkNTU1J1bGUuY2FsbCh0aGlzKTtcblx0dGhpcy5jc3NSdWxlcyA9IFtdO1xufTtcblxuQ1NTT00uQ1NTSG9zdFJ1bGUucHJvdG90eXBlID0gbmV3IENTU09NLkNTU1J1bGUoKTtcbkNTU09NLkNTU0hvc3RSdWxlLnByb3RvdHlwZS5jb25zdHJ1Y3RvciA9IENTU09NLkNTU0hvc3RSdWxlO1xuQ1NTT00uQ1NTSG9zdFJ1bGUucHJvdG90eXBlLnR5cGUgPSAxMDAxO1xuLy9GSVhNRVxuLy9DU1NPTS5DU1NIb3N0UnVsZS5wcm90b3R5cGUuaW5zZXJ0UnVsZSA9IENTU1N0eWxlU2hlZXQucHJvdG90eXBlLmluc2VydFJ1bGU7XG4vL0NTU09NLkNTU0hvc3RSdWxlLnByb3RvdHlwZS5kZWxldGVSdWxlID0gQ1NTU3R5bGVTaGVldC5wcm90b3R5cGUuZGVsZXRlUnVsZTtcblxuT2JqZWN0LmRlZmluZVByb3BlcnR5KENTU09NLkNTU0hvc3RSdWxlLnByb3RvdHlwZSwgXCJjc3NUZXh0XCIsIHtcblx0Z2V0OiBmdW5jdGlvbigpIHtcblx0XHR2YXIgY3NzVGV4dHMgPSBbXTtcblx0XHRmb3IgKHZhciBpPTAsIGxlbmd0aD10aGlzLmNzc1J1bGVzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG5cdFx0XHRjc3NUZXh0cy5wdXNoKHRoaXMuY3NzUnVsZXNbaV0uY3NzVGV4dCk7XG5cdFx0fVxuXHRcdHJldHVybiBcIkBob3N0IHtcIiArIGNzc1RleHRzLmpvaW4oXCJcIikgKyBcIn1cIjtcblx0fVxufSk7XG5cblxuLy8uQ29tbW9uSlNcbmV4cG9ydHMuQ1NTSG9zdFJ1bGUgPSBDU1NPTS5DU1NIb3N0UnVsZTtcbi8vL0NvbW1vbkpTXG4vLy5Db21tb25KU1xudmFyIENTU09NID0gQ1NTT018fHt9O1xuLy8vQ29tbW9uSlNcblxuXG4vKipcbiAqIEBjb25zdHJ1Y3RvclxuICogQHNlZSBodHRwOi8vZGV2LnczLm9yZy9jc3N3Zy9jc3NvbS8jdGhlLXN0eWxlc2hlZXQtaW50ZXJmYWNlXG4gKi9cbkNTU09NLlN0eWxlU2hlZXQgPSBmdW5jdGlvbiBTdHlsZVNoZWV0KCkge1xuXHR0aGlzLnBhcmVudFN0eWxlU2hlZXQgPSBudWxsO1xufTtcblxuXG4vLy5Db21tb25KU1xuZXhwb3J0cy5TdHlsZVNoZWV0ID0gQ1NTT00uU3R5bGVTaGVldDtcbi8vL0NvbW1vbkpTXG4vLy5Db21tb25KU1xudmFyIENTU09NID0gQ1NTT018fHt9O1xuLy8vQ29tbW9uSlNcblxuXG4vKipcbiAqIEBjb25zdHJ1Y3RvclxuICogQHNlZSBodHRwOi8vd3d3LnczLm9yZy9UUi9ET00tTGV2ZWwtMi1TdHlsZS9jc3MuaHRtbCNDU1MtQ1NTU3R5bGVTaGVldFxuICovXG5DU1NPTS5DU1NTdHlsZVNoZWV0ID0gZnVuY3Rpb24gQ1NTU3R5bGVTaGVldCgpIHtcblx0Q1NTT00uU3R5bGVTaGVldC5jYWxsKHRoaXMpO1xuXHR0aGlzLmNzc1J1bGVzID0gW107XG59O1xuXG5cbkNTU09NLkNTU1N0eWxlU2hlZXQucHJvdG90eXBlID0gbmV3IENTU09NLlN0eWxlU2hlZXQoKTtcbkNTU09NLkNTU1N0eWxlU2hlZXQucHJvdG90eXBlLmNvbnN0cnVjdG9yID0gQ1NTT00uQ1NTU3R5bGVTaGVldDtcblxuXG4vKipcbiAqIFVzZWQgdG8gaW5zZXJ0IGEgbmV3IHJ1bGUgaW50byB0aGUgc3R5bGUgc2hlZXQuIFRoZSBuZXcgcnVsZSBub3cgYmVjb21lcyBwYXJ0IG9mIHRoZSBjYXNjYWRlLlxuICpcbiAqICAgc2hlZXQgPSBuZXcgU2hlZXQoXCJib2R5IHttYXJnaW46IDB9XCIpXG4gKiAgIHNoZWV0LnRvU3RyaW5nKClcbiAqICAgLT4gXCJib2R5e21hcmdpbjowO31cIlxuICogICBzaGVldC5pbnNlcnRSdWxlKFwiaW1nIHtib3JkZXI6IG5vbmV9XCIsIDApXG4gKiAgIC0+IDBcbiAqICAgc2hlZXQudG9TdHJpbmcoKVxuICogICAtPiBcImltZ3tib3JkZXI6bm9uZTt9Ym9keXttYXJnaW46MDt9XCJcbiAqXG4gKiBAcGFyYW0ge3N0cmluZ30gcnVsZVxuICogQHBhcmFtIHtudW1iZXJ9IGluZGV4XG4gKiBAc2VlIGh0dHA6Ly93d3cudzMub3JnL1RSL0RPTS1MZXZlbC0yLVN0eWxlL2Nzcy5odG1sI0NTUy1DU1NTdHlsZVNoZWV0LWluc2VydFJ1bGVcbiAqIEByZXR1cm4ge251bWJlcn0gVGhlIGluZGV4IHdpdGhpbiB0aGUgc3R5bGUgc2hlZXQncyBydWxlIGNvbGxlY3Rpb24gb2YgdGhlIG5ld2x5IGluc2VydGVkIHJ1bGUuXG4gKi9cbkNTU09NLkNTU1N0eWxlU2hlZXQucHJvdG90eXBlLmluc2VydFJ1bGUgPSBmdW5jdGlvbihydWxlLCBpbmRleCkge1xuXHRpZiAoaW5kZXggPCAwIHx8IGluZGV4ID4gdGhpcy5jc3NSdWxlcy5sZW5ndGgpIHtcblx0XHR0aHJvdyBuZXcgUmFuZ2VFcnJvcihcIklOREVYX1NJWkVfRVJSXCIpO1xuXHR9XG5cdHZhciBjc3NSdWxlID0gQ1NTT00ucGFyc2UocnVsZSkuY3NzUnVsZXNbMF07XG5cdGNzc1J1bGUucGFyZW50U3R5bGVTaGVldCA9IHRoaXM7XG5cdHRoaXMuY3NzUnVsZXMuc3BsaWNlKGluZGV4LCAwLCBjc3NSdWxlKTtcblx0cmV0dXJuIGluZGV4O1xufTtcblxuXG4vKipcbiAqIFVzZWQgdG8gZGVsZXRlIGEgcnVsZSBmcm9tIHRoZSBzdHlsZSBzaGVldC5cbiAqXG4gKiAgIHNoZWV0ID0gbmV3IFNoZWV0KFwiaW1ne2JvcmRlcjpub25lfSBib2R5e21hcmdpbjowfVwiKVxuICogICBzaGVldC50b1N0cmluZygpXG4gKiAgIC0+IFwiaW1ne2JvcmRlcjpub25lO31ib2R5e21hcmdpbjowO31cIlxuICogICBzaGVldC5kZWxldGVSdWxlKDApXG4gKiAgIHNoZWV0LnRvU3RyaW5nKClcbiAqICAgLT4gXCJib2R5e21hcmdpbjowO31cIlxuICpcbiAqIEBwYXJhbSB7bnVtYmVyfSBpbmRleCB3aXRoaW4gdGhlIHN0eWxlIHNoZWV0J3MgcnVsZSBsaXN0IG9mIHRoZSBydWxlIHRvIHJlbW92ZS5cbiAqIEBzZWUgaHR0cDovL3d3dy53My5vcmcvVFIvRE9NLUxldmVsLTItU3R5bGUvY3NzLmh0bWwjQ1NTLUNTU1N0eWxlU2hlZXQtZGVsZXRlUnVsZVxuICovXG5DU1NPTS5DU1NTdHlsZVNoZWV0LnByb3RvdHlwZS5kZWxldGVSdWxlID0gZnVuY3Rpb24oaW5kZXgpIHtcblx0aWYgKGluZGV4IDwgMCB8fCBpbmRleCA+PSB0aGlzLmNzc1J1bGVzLmxlbmd0aCkge1xuXHRcdHRocm93IG5ldyBSYW5nZUVycm9yKFwiSU5ERVhfU0laRV9FUlJcIik7XG5cdH1cblx0dGhpcy5jc3NSdWxlcy5zcGxpY2UoaW5kZXgsIDEpO1xufTtcblxuXG4vKipcbiAqIE5PTi1TVEFOREFSRFxuICogQHJldHVybiB7c3RyaW5nfSBzZXJpYWxpemUgc3R5bGVzaGVldFxuICovXG5DU1NPTS5DU1NTdHlsZVNoZWV0LnByb3RvdHlwZS50b1N0cmluZyA9IGZ1bmN0aW9uKCkge1xuXHR2YXIgcmVzdWx0ID0gXCJcIjtcblx0dmFyIHJ1bGVzID0gdGhpcy5jc3NSdWxlcztcblx0Zm9yICh2YXIgaT0wOyBpPHJ1bGVzLmxlbmd0aDsgaSsrKSB7XG5cdFx0cmVzdWx0ICs9IHJ1bGVzW2ldLmNzc1RleHQgKyBcIlxcblwiO1xuXHR9XG5cdHJldHVybiByZXN1bHQ7XG59O1xuXG5cbi8vLkNvbW1vbkpTXG5leHBvcnRzLkNTU1N0eWxlU2hlZXQgPSBDU1NPTS5DU1NTdHlsZVNoZWV0O1xuLy8vQ29tbW9uSlNcbi8vLkNvbW1vbkpTXG52YXIgQ1NTT00gPSBDU1NPTXx8e307XG4vLy9Db21tb25KU1xuXG5cbi8qKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAc2VlIGh0dHA6Ly93d3cudzMub3JnL1RSL2NzczMtYW5pbWF0aW9ucy8jRE9NLUNTU0tleWZyYW1lc1J1bGVcbiAqL1xuQ1NTT00uQ1NTS2V5ZnJhbWVzUnVsZSA9IGZ1bmN0aW9uIENTU0tleWZyYW1lc1J1bGUoKSB7XG5cdENTU09NLkNTU1J1bGUuY2FsbCh0aGlzKTtcblx0dGhpcy5uYW1lID0gJyc7XG5cdHRoaXMuY3NzUnVsZXMgPSBbXTtcbn07XG5cbkNTU09NLkNTU0tleWZyYW1lc1J1bGUucHJvdG90eXBlID0gbmV3IENTU09NLkNTU1J1bGUoKTtcbkNTU09NLkNTU0tleWZyYW1lc1J1bGUucHJvdG90eXBlLmNvbnN0cnVjdG9yID0gQ1NTT00uQ1NTS2V5ZnJhbWVzUnVsZTtcbkNTU09NLkNTU0tleWZyYW1lc1J1bGUucHJvdG90eXBlLnR5cGUgPSA4O1xuLy9GSVhNRVxuLy9DU1NPTS5DU1NLZXlmcmFtZXNSdWxlLnByb3RvdHlwZS5pbnNlcnRSdWxlID0gQ1NTU3R5bGVTaGVldC5wcm90b3R5cGUuaW5zZXJ0UnVsZTtcbi8vQ1NTT00uQ1NTS2V5ZnJhbWVzUnVsZS5wcm90b3R5cGUuZGVsZXRlUnVsZSA9IENTU1N0eWxlU2hlZXQucHJvdG90eXBlLmRlbGV0ZVJ1bGU7XG5cbi8vIGh0dHA6Ly93d3cub3BlbnNvdXJjZS5hcHBsZS5jb20vc291cmNlL1dlYkNvcmUvV2ViQ29yZS05NTUuNjYuMS9jc3MvV2ViS2l0Q1NTS2V5ZnJhbWVzUnVsZS5jcHBcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShDU1NPTS5DU1NLZXlmcmFtZXNSdWxlLnByb3RvdHlwZSwgXCJjc3NUZXh0XCIsIHtcbiAgZ2V0OiBmdW5jdGlvbigpIHtcbiAgICB2YXIgY3NzVGV4dHMgPSBbXTtcbiAgICBmb3IgKHZhciBpPTAsIGxlbmd0aD10aGlzLmNzc1J1bGVzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBjc3NUZXh0cy5wdXNoKFwiICBcIiArIHRoaXMuY3NzUnVsZXNbaV0uY3NzVGV4dCk7XG4gICAgfVxuICAgIHJldHVybiBcIkBcIiArICh0aGlzLl92ZW5kb3JQcmVmaXggfHwgJycpICsgXCJrZXlmcmFtZXMgXCIgKyB0aGlzLm5hbWUgKyBcIiB7IFxcblwiICsgY3NzVGV4dHMuam9pbihcIlxcblwiKSArIFwiXFxufVwiO1xuICB9XG59KTtcblxuXG4vLy5Db21tb25KU1xuZXhwb3J0cy5DU1NLZXlmcmFtZXNSdWxlID0gQ1NTT00uQ1NTS2V5ZnJhbWVzUnVsZTtcbi8vL0NvbW1vbkpTXG4vLy5Db21tb25KU1xudmFyIENTU09NID0gQ1NTT018fHt9O1xuLy8vQ29tbW9uSlNcblxuXG4vKipcbiAqIEBjb25zdHJ1Y3RvclxuICogQHNlZSBodHRwOi8vd3d3LnczLm9yZy9UUi9jc3MzLWFuaW1hdGlvbnMvI0RPTS1DU1NLZXlmcmFtZVJ1bGVcbiAqL1xuQ1NTT00uQ1NTS2V5ZnJhbWVSdWxlID0gZnVuY3Rpb24gQ1NTS2V5ZnJhbWVSdWxlKCkge1xuXHRDU1NPTS5DU1NSdWxlLmNhbGwodGhpcyk7XG5cdHRoaXMua2V5VGV4dCA9ICcnO1xuXHR0aGlzLnN0eWxlID0gbmV3IENTU09NLkNTU1N0eWxlRGVjbGFyYXRpb24oKTtcblx0dGhpcy5zdHlsZS5wYXJlbnRSdWxlID0gdGhpcztcbn07XG5cbkNTU09NLkNTU0tleWZyYW1lUnVsZS5wcm90b3R5cGUgPSBuZXcgQ1NTT00uQ1NTUnVsZSgpO1xuQ1NTT00uQ1NTS2V5ZnJhbWVSdWxlLnByb3RvdHlwZS5jb25zdHJ1Y3RvciA9IENTU09NLkNTU0tleWZyYW1lUnVsZTtcbkNTU09NLkNTU0tleWZyYW1lUnVsZS5wcm90b3R5cGUudHlwZSA9IDk7XG4vL0ZJWE1FXG4vL0NTU09NLkNTU0tleWZyYW1lUnVsZS5wcm90b3R5cGUuaW5zZXJ0UnVsZSA9IENTU1N0eWxlU2hlZXQucHJvdG90eXBlLmluc2VydFJ1bGU7XG4vL0NTU09NLkNTU0tleWZyYW1lUnVsZS5wcm90b3R5cGUuZGVsZXRlUnVsZSA9IENTU1N0eWxlU2hlZXQucHJvdG90eXBlLmRlbGV0ZVJ1bGU7XG5cbi8vIGh0dHA6Ly93d3cub3BlbnNvdXJjZS5hcHBsZS5jb20vc291cmNlL1dlYkNvcmUvV2ViQ29yZS05NTUuNjYuMS9jc3MvV2ViS2l0Q1NTS2V5ZnJhbWVSdWxlLmNwcFxuT2JqZWN0LmRlZmluZVByb3BlcnR5KENTU09NLkNTU0tleWZyYW1lUnVsZS5wcm90b3R5cGUsIFwiY3NzVGV4dFwiLCB7XG4gIGdldDogZnVuY3Rpb24oKSB7XG4gICAgcmV0dXJuIHRoaXMua2V5VGV4dCArIFwiIHtcIiArIHRoaXMuc3R5bGUuY3NzVGV4dCArIFwifSBcIjtcbiAgfVxufSk7XG5cblxuLy8uQ29tbW9uSlNcbmV4cG9ydHMuQ1NTS2V5ZnJhbWVSdWxlID0gQ1NTT00uQ1NTS2V5ZnJhbWVSdWxlO1xuLy8vQ29tbW9uSlNcbi8vLkNvbW1vbkpTXG52YXIgQ1NTT00gPSBDU1NPTXx8e307XG4vLy9Db21tb25KU1xuXG5cbi8qKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAc2VlIGh0dHBzOi8vZGV2ZWxvcGVyLm1vemlsbGEub3JnL2VuL0NTUy9ALW1vei1kb2N1bWVudFxuICovXG5DU1NPTS5NYXRjaGVyTGlzdCA9IGZ1bmN0aW9uIE1hdGNoZXJMaXN0KCl7XG4gICAgdGhpcy5sZW5ndGggPSAwO1xufTtcblxuQ1NTT00uTWF0Y2hlckxpc3QucHJvdG90eXBlID0ge1xuXG4gICAgY29uc3RydWN0b3I6IENTU09NLk1hdGNoZXJMaXN0LFxuXG4gICAgLyoqXG4gICAgICogQHJldHVybiB7c3RyaW5nfVxuICAgICAqL1xuICAgIGdldCBtYXRjaGVyVGV4dCgpIHtcbiAgICAgICAgcmV0dXJuIEFycmF5LnByb3RvdHlwZS5qb2luLmNhbGwodGhpcywgXCIsIFwiKTtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogQHBhcmFtIHtzdHJpbmd9IHZhbHVlXG4gICAgICovXG4gICAgc2V0IG1hdGNoZXJUZXh0KHZhbHVlKSB7XG4gICAgICAgIC8vIGp1c3QgYSB0ZW1wb3Jhcnkgc29sdXRpb24sIGFjdHVhbGx5IGl0IG1heSBiZSB3cm9uZyBieSBqdXN0IHNwbGl0IHRoZSB2YWx1ZSB3aXRoICcsJywgYmVjYXVzZSBhIHVybCBjYW4gaW5jbHVkZSAnLCcuXG4gICAgICAgIHZhciB2YWx1ZXMgPSB2YWx1ZS5zcGxpdChcIixcIik7XG4gICAgICAgIHZhciBsZW5ndGggPSB0aGlzLmxlbmd0aCA9IHZhbHVlcy5sZW5ndGg7XG4gICAgICAgIGZvciAodmFyIGk9MDsgaTxsZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgdGhpc1tpXSA9IHZhbHVlc1tpXS50cmltKCk7XG4gICAgICAgIH1cbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogQHBhcmFtIHtzdHJpbmd9IG1hdGNoZXJcbiAgICAgKi9cbiAgICBhcHBlbmRNYXRjaGVyOiBmdW5jdGlvbihtYXRjaGVyKSB7XG4gICAgICAgIGlmIChBcnJheS5wcm90b3R5cGUuaW5kZXhPZi5jYWxsKHRoaXMsIG1hdGNoZXIpID09PSAtMSkge1xuICAgICAgICAgICAgdGhpc1t0aGlzLmxlbmd0aF0gPSBtYXRjaGVyO1xuICAgICAgICAgICAgdGhpcy5sZW5ndGgrKztcbiAgICAgICAgfVxuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBAcGFyYW0ge3N0cmluZ30gbWF0Y2hlclxuICAgICAqL1xuICAgIGRlbGV0ZU1hdGNoZXI6IGZ1bmN0aW9uKG1hdGNoZXIpIHtcbiAgICAgICAgdmFyIGluZGV4ID0gQXJyYXkucHJvdG90eXBlLmluZGV4T2YuY2FsbCh0aGlzLCBtYXRjaGVyKTtcbiAgICAgICAgaWYgKGluZGV4ICE9PSAtMSkge1xuICAgICAgICAgICAgQXJyYXkucHJvdG90eXBlLnNwbGljZS5jYWxsKHRoaXMsIGluZGV4LCAxKTtcbiAgICAgICAgfVxuICAgIH1cblxufTtcblxuXG4vLy5Db21tb25KU1xuZXhwb3J0cy5NYXRjaGVyTGlzdCA9IENTU09NLk1hdGNoZXJMaXN0O1xuLy8vQ29tbW9uSlNcbi8vLkNvbW1vbkpTXG52YXIgQ1NTT00gPSBDU1NPTXx8e307XG4vLy9Db21tb25KU1xuXG5cbi8qKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAc2VlIGh0dHBzOi8vZGV2ZWxvcGVyLm1vemlsbGEub3JnL2VuL0NTUy9ALW1vei1kb2N1bWVudFxuICovXG5DU1NPTS5DU1NEb2N1bWVudFJ1bGUgPSBmdW5jdGlvbiBDU1NEb2N1bWVudFJ1bGUoKSB7XG4gICAgQ1NTT00uQ1NTUnVsZS5jYWxsKHRoaXMpO1xuICAgIHRoaXMubWF0Y2hlciA9IG5ldyBDU1NPTS5NYXRjaGVyTGlzdCgpO1xuICAgIHRoaXMuY3NzUnVsZXMgPSBbXTtcbn07XG5cbkNTU09NLkNTU0RvY3VtZW50UnVsZS5wcm90b3R5cGUgPSBuZXcgQ1NTT00uQ1NTUnVsZSgpO1xuQ1NTT00uQ1NTRG9jdW1lbnRSdWxlLnByb3RvdHlwZS5jb25zdHJ1Y3RvciA9IENTU09NLkNTU0RvY3VtZW50UnVsZTtcbkNTU09NLkNTU0RvY3VtZW50UnVsZS5wcm90b3R5cGUudHlwZSA9IDEwO1xuLy9GSVhNRVxuLy9DU1NPTS5DU1NEb2N1bWVudFJ1bGUucHJvdG90eXBlLmluc2VydFJ1bGUgPSBDU1NTdHlsZVNoZWV0LnByb3RvdHlwZS5pbnNlcnRSdWxlO1xuLy9DU1NPTS5DU1NEb2N1bWVudFJ1bGUucHJvdG90eXBlLmRlbGV0ZVJ1bGUgPSBDU1NTdHlsZVNoZWV0LnByb3RvdHlwZS5kZWxldGVSdWxlO1xuXG5PYmplY3QuZGVmaW5lUHJvcGVydHkoQ1NTT00uQ1NTRG9jdW1lbnRSdWxlLnByb3RvdHlwZSwgXCJjc3NUZXh0XCIsIHtcbiAgZ2V0OiBmdW5jdGlvbigpIHtcbiAgICB2YXIgY3NzVGV4dHMgPSBbXTtcbiAgICBmb3IgKHZhciBpPTAsIGxlbmd0aD10aGlzLmNzc1J1bGVzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICAgIGNzc1RleHRzLnB1c2godGhpcy5jc3NSdWxlc1tpXS5jc3NUZXh0KTtcbiAgICB9XG4gICAgcmV0dXJuIFwiQC1tb3otZG9jdW1lbnQgXCIgKyB0aGlzLm1hdGNoZXIubWF0Y2hlclRleHQgKyBcIiB7XCIgKyBjc3NUZXh0cy5qb2luKFwiXCIpICsgXCJ9XCI7XG4gIH1cbn0pO1xuXG5cbi8vLkNvbW1vbkpTXG5leHBvcnRzLkNTU0RvY3VtZW50UnVsZSA9IENTU09NLkNTU0RvY3VtZW50UnVsZTtcbi8vL0NvbW1vbkpTXG4vLy5Db21tb25KU1xudmFyIENTU09NID0gQ1NTT018fHt9O1xuLy8vQ29tbW9uSlNcblxuXG4vKipcbiAqIEBjb25zdHJ1Y3RvclxuICogQHNlZSBodHRwOi8vd3d3LnczLm9yZy9UUi9ET00tTGV2ZWwtMi1TdHlsZS9jc3MuaHRtbCNDU1MtQ1NTVmFsdWVcbiAqXG4gKiBUT0RPOiBhZGQgaWYgbmVlZGVkXG4gKi9cbkNTU09NLkNTU1ZhbHVlID0gZnVuY3Rpb24gQ1NTVmFsdWUoKSB7XG59O1xuXG5DU1NPTS5DU1NWYWx1ZS5wcm90b3R5cGUgPSB7XG5cdGNvbnN0cnVjdG9yOiBDU1NPTS5DU1NWYWx1ZSxcblxuXHQvLyBAc2VlOiBodHRwOi8vd3d3LnczLm9yZy9UUi9ET00tTGV2ZWwtMi1TdHlsZS9jc3MuaHRtbCNDU1MtQ1NTVmFsdWVcblx0c2V0IGNzc1RleHQodGV4dCkge1xuXHRcdHZhciBuYW1lID0gdGhpcy5fZ2V0Q29uc3RydWN0b3JOYW1lKCk7XG5cblx0XHR0aHJvdyBuZXcgRXJyb3IoJ0RPTUV4Y2VwdGlvbjogcHJvcGVydHkgXCJjc3NUZXh0XCIgb2YgXCInICsgbmFtZSArICdcIiBpcyByZWFkb25seSBhbmQgY2FuIG5vdCBiZSByZXBsYWNlZCB3aXRoIFwiJyArIHRleHQgKyAnXCIhJyk7XG5cdH0sXG5cblx0Z2V0IGNzc1RleHQoKSB7XG5cdFx0dmFyIG5hbWUgPSB0aGlzLl9nZXRDb25zdHJ1Y3Rvck5hbWUoKTtcblxuXHRcdHRocm93IG5ldyBFcnJvcignZ2V0dGVyIFwiY3NzVGV4dFwiIG9mIFwiJyArIG5hbWUgKyAnXCIgaXMgbm90IGltcGxlbWVudGVkIScpO1xuXHR9LFxuXG5cdF9nZXRDb25zdHJ1Y3Rvck5hbWU6IGZ1bmN0aW9uKCkge1xuXHRcdHZhciBzID0gdGhpcy5jb25zdHJ1Y3Rvci50b1N0cmluZygpLFxuXHRcdFx0XHRjID0gcy5tYXRjaCgvZnVuY3Rpb25cXHMoW15cXChdKykvKSxcblx0XHRcdFx0bmFtZSA9IGNbMV07XG5cblx0XHRyZXR1cm4gbmFtZTtcblx0fVxufTtcblxuXG4vLy5Db21tb25KU1xuZXhwb3J0cy5DU1NWYWx1ZSA9IENTU09NLkNTU1ZhbHVlO1xuLy8vQ29tbW9uSlNcbi8vLkNvbW1vbkpTXG52YXIgQ1NTT00gPSBDU1NPTXx8e307XG4vLy9Db21tb25KU1xuXG5cbi8qKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAc2VlIGh0dHA6Ly9tc2RuLm1pY3Jvc29mdC5jb20vZW4tdXMvbGlicmFyeS9tczUzNzYzNCh2PXZzLjg1KS5hc3B4XG4gKlxuICovXG5DU1NPTS5DU1NWYWx1ZUV4cHJlc3Npb24gPSBmdW5jdGlvbiBDU1NWYWx1ZUV4cHJlc3Npb24odG9rZW4sIGlkeCkge1xuXHR0aGlzLl90b2tlbiA9IHRva2VuO1xuXHR0aGlzLl9pZHggPSBpZHg7XG59O1xuXG5DU1NPTS5DU1NWYWx1ZUV4cHJlc3Npb24ucHJvdG90eXBlID0gbmV3IENTU09NLkNTU1ZhbHVlKCk7XG5DU1NPTS5DU1NWYWx1ZUV4cHJlc3Npb24ucHJvdG90eXBlLmNvbnN0cnVjdG9yID0gQ1NTT00uQ1NTVmFsdWVFeHByZXNzaW9uO1xuXG4vKipcbiAqIHBhcnNlIGNzcyBleHByZXNzaW9uKCkgdmFsdWVcbiAqXG4gKiBAcmV0dXJuIHtPYmplY3R9XG4gKiAgICAgICAgIC0gZXJyb3I6XG4gKiAgICAgICAgIG9yXG4gKiAgICAgICAgIC0gaWR4OlxuICogICAgICAgICAtIGV4cHJlc3Npb246XG4gKlxuICogRXhhbXBsZTpcbiAqXG4gKiAuc2VsZWN0b3Ige1xuICpcdFx0em9vbTogZXhwcmVzc2lvbihkb2N1bWVudEVsZW1lbnQuY2xpZW50V2lkdGggPiAxMDAwID8gJzEwMDBweCcgOiAnYXV0bycpO1xuICogfVxuICovXG5DU1NPTS5DU1NWYWx1ZUV4cHJlc3Npb24ucHJvdG90eXBlLnBhcnNlID0gZnVuY3Rpb24oKSB7XG5cdHZhciB0b2tlbiA9IHRoaXMuX3Rva2VuLFxuXHRcdFx0aWR4ID0gdGhpcy5faWR4O1xuXG5cdHZhciBjaGFyYWN0ZXIgPSAnJyxcblx0XHRcdGV4cHJlc3Npb24gPSAnJyxcblx0XHRcdGVycm9yID0gJycsXG5cdFx0XHRpbmZvLFxuXHRcdFx0cGFyZW4gPSBbXTtcblxuXG5cdGZvciAoOyA7ICsraWR4KSB7XG5cdFx0Y2hhcmFjdGVyID0gdG9rZW4uY2hhckF0KGlkeCk7XG5cblx0XHQvLyBlbmQgb2YgdG9rZW5cblx0XHRpZiAoY2hhcmFjdGVyID09PSAnJykge1xuXHRcdFx0ZXJyb3IgPSAnY3NzIGV4cHJlc3Npb24gZXJyb3I6IHVuZmluaXNoZWQgZXhwcmVzc2lvbiEnO1xuXHRcdFx0YnJlYWs7XG5cdFx0fVxuXG5cdFx0c3dpdGNoKGNoYXJhY3Rlcikge1xuXHRcdFx0Y2FzZSAnKCc6XG5cdFx0XHRcdHBhcmVuLnB1c2goY2hhcmFjdGVyKTtcblx0XHRcdFx0ZXhwcmVzc2lvbiArPSBjaGFyYWN0ZXI7XG5cdFx0XHRcdGJyZWFrO1xuXG5cdFx0XHRjYXNlICcpJzpcblx0XHRcdFx0cGFyZW4ucG9wKGNoYXJhY3Rlcik7XG5cdFx0XHRcdGV4cHJlc3Npb24gKz0gY2hhcmFjdGVyO1xuXHRcdFx0XHRicmVhaztcblxuXHRcdFx0Y2FzZSAnLyc6XG5cdFx0XHRcdGlmICgoaW5mbyA9IHRoaXMuX3BhcnNlSlNDb21tZW50KHRva2VuLCBpZHgpKSkgeyAvLyBjb21tZW50P1xuXHRcdFx0XHRcdGlmIChpbmZvLmVycm9yKSB7XG5cdFx0XHRcdFx0XHRlcnJvciA9ICdjc3MgZXhwcmVzc2lvbiBlcnJvcjogdW5maW5pc2hlZCBjb21tZW50IGluIGV4cHJlc3Npb24hJztcblx0XHRcdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRcdFx0aWR4ID0gaW5mby5pZHg7XG5cdFx0XHRcdFx0XHQvLyBpZ25vcmUgdGhlIGNvbW1lbnRcblx0XHRcdFx0XHR9XG5cdFx0XHRcdH0gZWxzZSBpZiAoKGluZm8gPSB0aGlzLl9wYXJzZUpTUmV4RXhwKHRva2VuLCBpZHgpKSkgeyAvLyByZWdleHBcblx0XHRcdFx0XHRpZHggPSBpbmZvLmlkeDtcblx0XHRcdFx0XHRleHByZXNzaW9uICs9IGluZm8udGV4dDtcblx0XHRcdFx0fSBlbHNlIHsgLy8gb3RoZXJcblx0XHRcdFx0XHRleHByZXNzaW9uICs9IGNoYXJhY3Rlcjtcblx0XHRcdFx0fVxuXHRcdFx0XHRicmVhaztcblxuXHRcdFx0Y2FzZSBcIidcIjpcblx0XHRcdGNhc2UgJ1wiJzpcblx0XHRcdFx0aW5mbyA9IHRoaXMuX3BhcnNlSlNTdHJpbmcodG9rZW4sIGlkeCwgY2hhcmFjdGVyKTtcblx0XHRcdFx0aWYgKGluZm8pIHsgLy8gc3RyaW5nXG5cdFx0XHRcdFx0aWR4ID0gaW5mby5pZHg7XG5cdFx0XHRcdFx0ZXhwcmVzc2lvbiArPSBpbmZvLnRleHQ7XG5cdFx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdFx0ZXhwcmVzc2lvbiArPSBjaGFyYWN0ZXI7XG5cdFx0XHRcdH1cblx0XHRcdFx0YnJlYWs7XG5cblx0XHRcdGRlZmF1bHQ6XG5cdFx0XHRcdGV4cHJlc3Npb24gKz0gY2hhcmFjdGVyO1xuXHRcdFx0XHRicmVhaztcblx0XHR9XG5cblx0XHRpZiAoZXJyb3IpIHtcblx0XHRcdGJyZWFrO1xuXHRcdH1cblxuXHRcdC8vIGVuZCBvZiBleHByZXNzaW9uXG5cdFx0aWYgKHBhcmVuLmxlbmd0aCA9PT0gMCkge1xuXHRcdFx0YnJlYWs7XG5cdFx0fVxuXHR9XG5cblx0dmFyIHJldDtcblx0aWYgKGVycm9yKSB7XG5cdFx0cmV0ID0ge1xuXHRcdFx0ZXJyb3I6IGVycm9yXG5cdFx0fTtcblx0fSBlbHNlIHtcblx0XHRyZXQgPSB7XG5cdFx0XHRpZHg6IGlkeCxcblx0XHRcdGV4cHJlc3Npb246IGV4cHJlc3Npb25cblx0XHR9O1xuXHR9XG5cblx0cmV0dXJuIHJldDtcbn07XG5cblxuLyoqXG4gKlxuICogQHJldHVybiB7T2JqZWN0fGZhbHNlfVxuICogICAgICAgICAgLSBpZHg6XG4gKiAgICAgICAgICAtIHRleHQ6XG4gKiAgICAgICAgICBvclxuICogICAgICAgICAgLSBlcnJvcjpcbiAqICAgICAgICAgIG9yXG4gKiAgICAgICAgICBmYWxzZVxuICpcbiAqL1xuQ1NTT00uQ1NTVmFsdWVFeHByZXNzaW9uLnByb3RvdHlwZS5fcGFyc2VKU0NvbW1lbnQgPSBmdW5jdGlvbih0b2tlbiwgaWR4KSB7XG5cdHZhciBuZXh0Q2hhciA9IHRva2VuLmNoYXJBdChpZHggKyAxKSxcblx0XHRcdHRleHQ7XG5cblx0aWYgKG5leHRDaGFyID09PSAnLycgfHwgbmV4dENoYXIgPT09ICcqJykge1xuXHRcdHZhciBzdGFydElkeCA9IGlkeCxcblx0XHRcdFx0ZW5kSWR4LFxuXHRcdFx0XHRjb21tZW50RW5kQ2hhcjtcblxuXHRcdGlmIChuZXh0Q2hhciA9PT0gJy8nKSB7IC8vIGxpbmUgY29tbWVudFxuXHRcdFx0Y29tbWVudEVuZENoYXIgPSAnXFxuJztcblx0XHR9IGVsc2UgaWYgKG5leHRDaGFyID09PSAnKicpIHsgLy8gYmxvY2sgY29tbWVudFxuXHRcdFx0Y29tbWVudEVuZENoYXIgPSAnKi8nO1xuXHRcdH1cblxuXHRcdGVuZElkeCA9IHRva2VuLmluZGV4T2YoY29tbWVudEVuZENoYXIsIHN0YXJ0SWR4ICsgMSArIDEpO1xuXHRcdGlmIChlbmRJZHggIT09IC0xKSB7XG5cdFx0XHRlbmRJZHggPSBlbmRJZHggKyBjb21tZW50RW5kQ2hhci5sZW5ndGggLSAxO1xuXHRcdFx0dGV4dCA9IHRva2VuLnN1YnN0cmluZyhpZHgsIGVuZElkeCArIDEpO1xuXHRcdFx0cmV0dXJuIHtcblx0XHRcdFx0aWR4OiBlbmRJZHgsXG5cdFx0XHRcdHRleHQ6IHRleHRcblx0XHRcdH07XG5cdFx0fSBlbHNlIHtcblx0XHRcdHZhciBlcnJvciA9ICdjc3MgZXhwcmVzc2lvbiBlcnJvcjogdW5maW5pc2hlZCBjb21tZW50IGluIGV4cHJlc3Npb24hJztcblx0XHRcdHJldHVybiB7XG5cdFx0XHRcdGVycm9yOiBlcnJvclxuXHRcdFx0fTtcblx0XHR9XG5cdH0gZWxzZSB7XG5cdFx0cmV0dXJuIGZhbHNlO1xuXHR9XG59O1xuXG5cbi8qKlxuICpcbiAqIEByZXR1cm4ge09iamVjdHxmYWxzZX1cbiAqXHRcdFx0XHRcdC0gaWR4OlxuICpcdFx0XHRcdFx0LSB0ZXh0OlxuICpcdFx0XHRcdFx0b3JcbiAqXHRcdFx0XHRcdGZhbHNlXG4gKlxuICovXG5DU1NPTS5DU1NWYWx1ZUV4cHJlc3Npb24ucHJvdG90eXBlLl9wYXJzZUpTU3RyaW5nID0gZnVuY3Rpb24odG9rZW4sIGlkeCwgc2VwKSB7XG5cdHZhciBlbmRJZHggPSB0aGlzLl9maW5kTWF0Y2hlZElkeCh0b2tlbiwgaWR4LCBzZXApLFxuXHRcdFx0dGV4dDtcblxuXHRpZiAoZW5kSWR4ID09PSAtMSkge1xuXHRcdHJldHVybiBmYWxzZTtcblx0fSBlbHNlIHtcblx0XHR0ZXh0ID0gdG9rZW4uc3Vic3RyaW5nKGlkeCwgZW5kSWR4ICsgc2VwLmxlbmd0aCk7XG5cblx0XHRyZXR1cm4ge1xuXHRcdFx0aWR4OiBlbmRJZHgsXG5cdFx0XHR0ZXh0OiB0ZXh0XG5cdFx0fTtcblx0fVxufTtcblxuXG4vKipcbiAqIHBhcnNlIHJlZ2V4cCBpbiBjc3MgZXhwcmVzc2lvblxuICpcbiAqIEByZXR1cm4ge09iamVjdHxmYWxzZX1cbiAqXHRcdFx0XHQtIGlkeDpcbiAqXHRcdFx0XHQtIHJlZ0V4cDpcbiAqXHRcdFx0XHRvclxuICpcdFx0XHRcdGZhbHNlXG4gKi9cblxuLypcblxuYWxsIGxlZ2FsIFJlZ0V4cFxuXG4vYS9cbigvYS8pXG5bL2EvXVxuWzEyLCAvYS9dXG5cbiEvYS9cblxuKy9hL1xuLS9hL1xuKiAvYS9cbi8gL2EvXG4lL2EvXG5cbj09PS9hL1xuIT09L2EvXG49PS9hL1xuIT0vYS9cbj4vYS9cbj49L2EvXG48L2EvXG48PS9hL1xuXG4mL2EvXG58L2EvXG5eL2EvXG5+L2EvXG48PC9hL1xuPj4vYS9cbj4+Pi9hL1xuXG4mJi9hL1xufHwvYS9cbj8vYS9cbj0vYS9cbiwvYS9cblxuXHRcdGRlbGV0ZSAvYS9cblx0XHRcdFx0aW4gL2EvXG5pbnN0YW5jZW9mIC9hL1xuXHRcdFx0XHRuZXcgL2EvXG5cdFx0dHlwZW9mIC9hL1xuXHRcdFx0dm9pZCAvYS9cblxuKi9cbkNTU09NLkNTU1ZhbHVlRXhwcmVzc2lvbi5wcm90b3R5cGUuX3BhcnNlSlNSZXhFeHAgPSBmdW5jdGlvbih0b2tlbiwgaWR4KSB7XG5cdHZhciBiZWZvcmUgPSB0b2tlbi5zdWJzdHJpbmcoMCwgaWR4KS5yZXBsYWNlKC9cXHMrJC8sIFwiXCIpLFxuXHRcdFx0bGVnYWxSZWd4ID0gW1xuXHRcdFx0XHQvXiQvLFxuXHRcdFx0XHQvXFwoJC8sXG5cdFx0XHRcdC9cXFskLyxcblx0XHRcdFx0L1xcISQvLFxuXHRcdFx0XHQvXFwrJC8sXG5cdFx0XHRcdC9cXC0kLyxcblx0XHRcdFx0L1xcKiQvLFxuXHRcdFx0XHQvXFwvXFxzKy8sXG5cdFx0XHRcdC9cXCUkLyxcblx0XHRcdFx0L1xcPSQvLFxuXHRcdFx0XHQvXFw+JC8sXG5cdFx0XHRcdC88JC8sXG5cdFx0XHRcdC9cXCYkLyxcblx0XHRcdFx0L1xcfCQvLFxuXHRcdFx0XHQvXFxeJC8sXG5cdFx0XHRcdC9cXH4kLyxcblx0XHRcdFx0L1xcPyQvLFxuXHRcdFx0XHQvXFwsJC8sXG5cdFx0XHRcdC9kZWxldGUkLyxcblx0XHRcdFx0L2luJC8sXG5cdFx0XHRcdC9pbnN0YW5jZW9mJC8sXG5cdFx0XHRcdC9uZXckLyxcblx0XHRcdFx0L3R5cGVvZiQvLFxuXHRcdFx0XHQvdm9pZCQvXG5cdFx0XHRdO1xuXG5cdHZhciBpc0xlZ2FsID0gbGVnYWxSZWd4LnNvbWUoZnVuY3Rpb24ocmVnKSB7XG5cdFx0cmV0dXJuIHJlZy50ZXN0KGJlZm9yZSk7XG5cdH0pO1xuXG5cdGlmICghaXNMZWdhbCkge1xuXHRcdHJldHVybiBmYWxzZTtcblx0fSBlbHNlIHtcblx0XHR2YXIgc2VwID0gJy8nO1xuXG5cdFx0Ly8gc2FtZSBsb2dpYyBhcyBzdHJpbmdcblx0XHRyZXR1cm4gdGhpcy5fcGFyc2VKU1N0cmluZyh0b2tlbiwgaWR4LCBzZXApO1xuXHR9XG59O1xuXG5cbi8qKlxuICpcbiAqIGZpbmQgbmV4dCBzZXAoc2FtZSBsaW5lKSBpbmRleCBpbiBgdG9rZW5gXG4gKlxuICogQHJldHVybiB7TnVtYmVyfVxuICpcbiAqL1xuQ1NTT00uQ1NTVmFsdWVFeHByZXNzaW9uLnByb3RvdHlwZS5fZmluZE1hdGNoZWRJZHggPSBmdW5jdGlvbih0b2tlbiwgaWR4LCBzZXApIHtcblx0dmFyIHN0YXJ0SWR4ID0gaWR4LFxuXHRcdFx0ZW5kSWR4O1xuXG5cdHZhciBOT1RfRk9VTkQgPSAtMTtcblxuXHR3aGlsZSh0cnVlKSB7XG5cdFx0ZW5kSWR4ID0gdG9rZW4uaW5kZXhPZihzZXAsIHN0YXJ0SWR4ICsgMSk7XG5cblx0XHRpZiAoZW5kSWR4ID09PSAtMSkgeyAvLyBub3QgZm91bmRcblx0XHRcdGVuZElkeCA9IE5PVF9GT1VORDtcblx0XHRcdGJyZWFrO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHR2YXIgdGV4dCA9IHRva2VuLnN1YnN0cmluZyhpZHggKyAxLCBlbmRJZHgpLFxuXHRcdFx0XHRcdG1hdGNoZWQgPSB0ZXh0Lm1hdGNoKC9cXFxcKyQvKTtcblx0XHRcdGlmICghbWF0Y2hlZCB8fCBtYXRjaGVkWzBdICUgMiA9PT0gMCkgeyAvLyBub3QgZXNjYXBlZFxuXHRcdFx0XHRicmVhaztcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdHN0YXJ0SWR4ID0gZW5kSWR4O1xuXHRcdFx0fVxuXHRcdH1cblx0fVxuXG5cdC8vIGJvdW5kYXJ5IG11c3QgYmUgaW4gdGhlIHNhbWUgbGluZShqcyBzdGluZyBvciByZWdleHApXG5cdHZhciBuZXh0TmV3TGluZUlkeCA9IHRva2VuLmluZGV4T2YoJ1xcbicsIGlkeCArIDEpO1xuXHRpZiAobmV4dE5ld0xpbmVJZHggPCBlbmRJZHgpIHtcblx0XHRlbmRJZHggPSBOT1RfRk9VTkQ7XG5cdH1cblxuXG5cdHJldHVybiBlbmRJZHg7XG59O1xuXG5cblxuXG4vLy5Db21tb25KU1xuZXhwb3J0cy5DU1NWYWx1ZUV4cHJlc3Npb24gPSBDU1NPTS5DU1NWYWx1ZUV4cHJlc3Npb247XG4vLy9Db21tb25KU1xuLy8uQ29tbW9uSlNcbnZhciBDU1NPTSA9IENTU09NfHx7fTtcbi8vL0NvbW1vbkpTXG5cblxuLyoqXG4gKiBAcGFyYW0ge3N0cmluZ30gdG9rZW5cbiAqL1xuQ1NTT00ucGFyc2UgPSBmdW5jdGlvbiBwYXJzZSh0b2tlbikge1xuXG5cdHZhciBpID0gMDtcblxuXHQvKipcblx0XHRcImJlZm9yZS1zZWxlY3RvclwiIG9yXG5cdFx0XCJzZWxlY3RvclwiIG9yXG5cdFx0XCJhdFJ1bGVcIiBvclxuXHRcdFwiYXRCbG9ja1wiIG9yXG5cdFx0XCJiZWZvcmUtbmFtZVwiIG9yXG5cdFx0XCJuYW1lXCIgb3Jcblx0XHRcImJlZm9yZS12YWx1ZVwiIG9yXG5cdFx0XCJ2YWx1ZVwiXG5cdCovXG5cdHZhciBzdGF0ZSA9IFwiYmVmb3JlLXNlbGVjdG9yXCI7XG5cblx0dmFyIGluZGV4O1xuXHR2YXIgYnVmZmVyID0gXCJcIjtcblx0dmFyIHZhbHVlUGFyZW50aGVzaXNEZXB0aCA9IDA7XG5cblx0dmFyIFNJR05JRklDQU5UX1dISVRFU1BBQ0UgPSB7XG5cdFx0XCJzZWxlY3RvclwiOiB0cnVlLFxuXHRcdFwidmFsdWVcIjogdHJ1ZSxcblx0XHRcInZhbHVlLXBhcmVudGhlc2lzXCI6IHRydWUsXG5cdFx0XCJhdFJ1bGVcIjogdHJ1ZSxcblx0XHRcImltcG9ydFJ1bGUtYmVnaW5cIjogdHJ1ZSxcblx0XHRcImltcG9ydFJ1bGVcIjogdHJ1ZSxcblx0XHRcImF0QmxvY2tcIjogdHJ1ZSxcblx0XHQnZG9jdW1lbnRSdWxlLWJlZ2luJzogdHJ1ZVxuXHR9O1xuXG5cdHZhciBzdHlsZVNoZWV0ID0gbmV3IENTU09NLkNTU1N0eWxlU2hlZXQoKTtcblxuXHQvLyBAdHlwZSBDU1NTdHlsZVNoZWV0fENTU01lZGlhUnVsZXxDU1NGb250RmFjZVJ1bGV8Q1NTS2V5ZnJhbWVzUnVsZXxDU1NEb2N1bWVudFJ1bGVcblx0dmFyIGN1cnJlbnRTY29wZSA9IHN0eWxlU2hlZXQ7XG5cblx0Ly8gQHR5cGUgQ1NTTWVkaWFSdWxlfENTU0tleWZyYW1lc1J1bGV8Q1NTRG9jdW1lbnRSdWxlXG5cdHZhciBwYXJlbnRSdWxlO1xuXG5cdHZhciBuYW1lLCBwcmlvcml0eT1cIlwiLCBzdHlsZVJ1bGUsIG1lZGlhUnVsZSwgaW1wb3J0UnVsZSwgZm9udEZhY2VSdWxlLCBrZXlmcmFtZXNSdWxlLCBkb2N1bWVudFJ1bGUsIGhvc3RSdWxlO1xuXG5cdHZhciBhdEtleWZyYW1lc1JlZ0V4cCA9IC9AKC0oPzpcXHcrLSkrKT9rZXlmcmFtZXMvZztcblxuXHR2YXIgcGFyc2VFcnJvciA9IGZ1bmN0aW9uKG1lc3NhZ2UpIHtcblx0XHR2YXIgbGluZXMgPSB0b2tlbi5zdWJzdHJpbmcoMCwgaSkuc3BsaXQoJ1xcbicpO1xuXHRcdHZhciBsaW5lQ291bnQgPSBsaW5lcy5sZW5ndGg7XG5cdFx0dmFyIGNoYXJDb3VudCA9IGxpbmVzLnBvcCgpLmxlbmd0aCArIDE7XG5cdFx0dmFyIGVycm9yID0gbmV3IEVycm9yKG1lc3NhZ2UgKyAnIChsaW5lICcgKyBsaW5lQ291bnQgKyAnLCBjaGFyICcgKyBjaGFyQ291bnQgKyAnKScpO1xuXHRcdGVycm9yLmxpbmUgPSBsaW5lQ291bnQ7XG5cdFx0LyoganNoaW50IHN1YiA6IHRydWUgKi9cblx0XHRlcnJvclsnY2hhciddID0gY2hhckNvdW50O1xuXHRcdGVycm9yLnN0eWxlU2hlZXQgPSBzdHlsZVNoZWV0O1xuXHRcdHRocm93IGVycm9yO1xuXHR9O1xuXG5cdGZvciAodmFyIGNoYXJhY3RlcjsgKGNoYXJhY3RlciA9IHRva2VuLmNoYXJBdChpKSk7IGkrKykge1xuXG5cdFx0c3dpdGNoIChjaGFyYWN0ZXIpIHtcblxuXHRcdGNhc2UgXCIgXCI6XG5cdFx0Y2FzZSBcIlxcdFwiOlxuXHRcdGNhc2UgXCJcXHJcIjpcblx0XHRjYXNlIFwiXFxuXCI6XG5cdFx0Y2FzZSBcIlxcZlwiOlxuXHRcdFx0aWYgKFNJR05JRklDQU5UX1dISVRFU1BBQ0Vbc3RhdGVdKSB7XG5cdFx0XHRcdGJ1ZmZlciArPSBjaGFyYWN0ZXI7XG5cdFx0XHR9XG5cdFx0XHRicmVhaztcblxuXHRcdC8vIFN0cmluZ1xuXHRcdGNhc2UgJ1wiJzpcblx0XHRcdGluZGV4ID0gaSArIDE7XG5cdFx0XHRkbyB7XG5cdFx0XHRcdGluZGV4ID0gdG9rZW4uaW5kZXhPZignXCInLCBpbmRleCkgKyAxO1xuXHRcdFx0XHRpZiAoIWluZGV4KSB7XG5cdFx0XHRcdFx0cGFyc2VFcnJvcignVW5tYXRjaGVkIFwiJyk7XG5cdFx0XHRcdH1cblx0XHRcdH0gd2hpbGUgKHRva2VuW2luZGV4IC0gMl0gPT09ICdcXFxcJyk7XG5cdFx0XHRidWZmZXIgKz0gdG9rZW4uc2xpY2UoaSwgaW5kZXgpO1xuXHRcdFx0aSA9IGluZGV4IC0gMTtcblx0XHRcdHN3aXRjaCAoc3RhdGUpIHtcblx0XHRcdFx0Y2FzZSAnYmVmb3JlLXZhbHVlJzpcblx0XHRcdFx0XHRzdGF0ZSA9ICd2YWx1ZSc7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgJ2ltcG9ydFJ1bGUtYmVnaW4nOlxuXHRcdFx0XHRcdHN0YXRlID0gJ2ltcG9ydFJ1bGUnO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0fVxuXHRcdFx0YnJlYWs7XG5cblx0XHRjYXNlIFwiJ1wiOlxuXHRcdFx0aW5kZXggPSBpICsgMTtcblx0XHRcdGRvIHtcblx0XHRcdFx0aW5kZXggPSB0b2tlbi5pbmRleE9mKFwiJ1wiLCBpbmRleCkgKyAxO1xuXHRcdFx0XHRpZiAoIWluZGV4KSB7XG5cdFx0XHRcdFx0cGFyc2VFcnJvcihcIlVubWF0Y2hlZCAnXCIpO1xuXHRcdFx0XHR9XG5cdFx0XHR9IHdoaWxlICh0b2tlbltpbmRleCAtIDJdID09PSAnXFxcXCcpO1xuXHRcdFx0YnVmZmVyICs9IHRva2VuLnNsaWNlKGksIGluZGV4KTtcblx0XHRcdGkgPSBpbmRleCAtIDE7XG5cdFx0XHRzd2l0Y2ggKHN0YXRlKSB7XG5cdFx0XHRcdGNhc2UgJ2JlZm9yZS12YWx1ZSc6XG5cdFx0XHRcdFx0c3RhdGUgPSAndmFsdWUnO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlICdpbXBvcnRSdWxlLWJlZ2luJzpcblx0XHRcdFx0XHRzdGF0ZSA9ICdpbXBvcnRSdWxlJztcblx0XHRcdFx0XHRicmVhaztcblx0XHRcdH1cblx0XHRcdGJyZWFrO1xuXG5cdFx0Ly8gQ29tbWVudFxuXHRcdGNhc2UgXCIvXCI6XG5cdFx0XHRpZiAodG9rZW4uY2hhckF0KGkgKyAxKSA9PT0gXCIqXCIpIHtcblx0XHRcdFx0aSArPSAyO1xuXHRcdFx0XHRpbmRleCA9IHRva2VuLmluZGV4T2YoXCIqL1wiLCBpKTtcblx0XHRcdFx0aWYgKGluZGV4ID09PSAtMSkge1xuXHRcdFx0XHRcdHBhcnNlRXJyb3IoXCJNaXNzaW5nICovXCIpO1xuXHRcdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRcdGkgPSBpbmRleCArIDE7XG5cdFx0XHRcdH1cblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdGJ1ZmZlciArPSBjaGFyYWN0ZXI7XG5cdFx0XHR9XG5cdFx0XHRpZiAoc3RhdGUgPT09IFwiaW1wb3J0UnVsZS1iZWdpblwiKSB7XG5cdFx0XHRcdGJ1ZmZlciArPSBcIiBcIjtcblx0XHRcdFx0c3RhdGUgPSBcImltcG9ydFJ1bGVcIjtcblx0XHRcdH1cblx0XHRcdGJyZWFrO1xuXG5cdFx0Ly8gQXQtcnVsZVxuXHRcdGNhc2UgXCJAXCI6XG5cdFx0XHRpZiAodG9rZW4uaW5kZXhPZihcIkAtbW96LWRvY3VtZW50XCIsIGkpID09PSBpKSB7XG5cdFx0XHRcdHN0YXRlID0gXCJkb2N1bWVudFJ1bGUtYmVnaW5cIjtcblx0XHRcdFx0ZG9jdW1lbnRSdWxlID0gbmV3IENTU09NLkNTU0RvY3VtZW50UnVsZSgpO1xuXHRcdFx0XHRkb2N1bWVudFJ1bGUuX19zdGFydHMgPSBpO1xuXHRcdFx0XHRpICs9IFwiLW1vei1kb2N1bWVudFwiLmxlbmd0aDtcblx0XHRcdFx0YnVmZmVyID0gXCJcIjtcblx0XHRcdFx0YnJlYWs7XG5cdFx0XHR9IGVsc2UgaWYgKHRva2VuLmluZGV4T2YoXCJAbWVkaWFcIiwgaSkgPT09IGkpIHtcblx0XHRcdFx0c3RhdGUgPSBcImF0QmxvY2tcIjtcblx0XHRcdFx0bWVkaWFSdWxlID0gbmV3IENTU09NLkNTU01lZGlhUnVsZSgpO1xuXHRcdFx0XHRtZWRpYVJ1bGUuX19zdGFydHMgPSBpO1xuXHRcdFx0XHRpICs9IFwibWVkaWFcIi5sZW5ndGg7XG5cdFx0XHRcdGJ1ZmZlciA9IFwiXCI7XG5cdFx0XHRcdGJyZWFrO1xuXHRcdFx0fSBlbHNlIGlmICh0b2tlbi5pbmRleE9mKFwiQGhvc3RcIiwgaSkgPT09IGkpIHtcblx0XHRcdFx0c3RhdGUgPSBcImhvc3RSdWxlLWJlZ2luXCI7XG5cdFx0XHRcdGkgKz0gXCJob3N0XCIubGVuZ3RoO1xuXHRcdFx0XHRob3N0UnVsZSA9IG5ldyBDU1NPTS5DU1NIb3N0UnVsZSgpO1xuXHRcdFx0XHRob3N0UnVsZS5fX3N0YXJ0cyA9IGk7XG5cdFx0XHRcdGJ1ZmZlciA9IFwiXCI7XG5cdFx0XHRcdGJyZWFrO1xuXHRcdFx0fSBlbHNlIGlmICh0b2tlbi5pbmRleE9mKFwiQGltcG9ydFwiLCBpKSA9PT0gaSkge1xuXHRcdFx0XHRzdGF0ZSA9IFwiaW1wb3J0UnVsZS1iZWdpblwiO1xuXHRcdFx0XHRpICs9IFwiaW1wb3J0XCIubGVuZ3RoO1xuXHRcdFx0XHRidWZmZXIgKz0gXCJAaW1wb3J0XCI7XG5cdFx0XHRcdGJyZWFrO1xuXHRcdFx0fSBlbHNlIGlmICh0b2tlbi5pbmRleE9mKFwiQGZvbnQtZmFjZVwiLCBpKSA9PT0gaSkge1xuXHRcdFx0XHRzdGF0ZSA9IFwiZm9udEZhY2VSdWxlLWJlZ2luXCI7XG5cdFx0XHRcdGkgKz0gXCJmb250LWZhY2VcIi5sZW5ndGg7XG5cdFx0XHRcdGZvbnRGYWNlUnVsZSA9IG5ldyBDU1NPTS5DU1NGb250RmFjZVJ1bGUoKTtcblx0XHRcdFx0Zm9udEZhY2VSdWxlLl9fc3RhcnRzID0gaTtcblx0XHRcdFx0YnVmZmVyID0gXCJcIjtcblx0XHRcdFx0YnJlYWs7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRhdEtleWZyYW1lc1JlZ0V4cC5sYXN0SW5kZXggPSBpO1xuXHRcdFx0XHR2YXIgbWF0Y2hLZXlmcmFtZXMgPSBhdEtleWZyYW1lc1JlZ0V4cC5leGVjKHRva2VuKTtcblx0XHRcdFx0aWYgKG1hdGNoS2V5ZnJhbWVzICYmIG1hdGNoS2V5ZnJhbWVzLmluZGV4ID09PSBpKSB7XG5cdFx0XHRcdFx0c3RhdGUgPSBcImtleWZyYW1lc1J1bGUtYmVnaW5cIjtcblx0XHRcdFx0XHRrZXlmcmFtZXNSdWxlID0gbmV3IENTU09NLkNTU0tleWZyYW1lc1J1bGUoKTtcblx0XHRcdFx0XHRrZXlmcmFtZXNSdWxlLl9fc3RhcnRzID0gaTtcblx0XHRcdFx0XHRrZXlmcmFtZXNSdWxlLl92ZW5kb3JQcmVmaXggPSBtYXRjaEtleWZyYW1lc1sxXTsgLy8gV2lsbCBjb21lIG91dCBhcyB1bmRlZmluZWQgaWYgbm8gcHJlZml4IHdhcyBmb3VuZFxuXHRcdFx0XHRcdGkgKz0gbWF0Y2hLZXlmcmFtZXNbMF0ubGVuZ3RoIC0gMTtcblx0XHRcdFx0XHRidWZmZXIgPSBcIlwiO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHR9IGVsc2UgaWYgKHN0YXRlID09PSBcInNlbGVjdG9yXCIpIHtcblx0XHRcdFx0XHRzdGF0ZSA9IFwiYXRSdWxlXCI7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHRcdGJ1ZmZlciArPSBjaGFyYWN0ZXI7XG5cdFx0XHRicmVhaztcblxuXHRcdGNhc2UgXCJ7XCI6XG5cdFx0XHRpZiAoc3RhdGUgPT09IFwic2VsZWN0b3JcIiB8fCBzdGF0ZSA9PT0gXCJhdFJ1bGVcIikge1xuXHRcdFx0XHRzdHlsZVJ1bGUuc2VsZWN0b3JUZXh0ID0gYnVmZmVyLnRyaW0oKTtcblx0XHRcdFx0c3R5bGVSdWxlLnN0eWxlLl9fc3RhcnRzID0gaTtcblx0XHRcdFx0YnVmZmVyID0gXCJcIjtcblx0XHRcdFx0c3RhdGUgPSBcImJlZm9yZS1uYW1lXCI7XG5cdFx0XHR9IGVsc2UgaWYgKHN0YXRlID09PSBcImF0QmxvY2tcIikge1xuXHRcdFx0XHRtZWRpYVJ1bGUubWVkaWEubWVkaWFUZXh0ID0gYnVmZmVyLnRyaW0oKTtcblx0XHRcdFx0Y3VycmVudFNjb3BlID0gcGFyZW50UnVsZSA9IG1lZGlhUnVsZTtcblx0XHRcdFx0bWVkaWFSdWxlLnBhcmVudFN0eWxlU2hlZXQgPSBzdHlsZVNoZWV0O1xuXHRcdFx0XHRidWZmZXIgPSBcIlwiO1xuXHRcdFx0XHRzdGF0ZSA9IFwiYmVmb3JlLXNlbGVjdG9yXCI7XG5cdFx0XHR9IGVsc2UgaWYgKHN0YXRlID09PSBcImhvc3RSdWxlLWJlZ2luXCIpIHtcblx0XHRcdFx0Y3VycmVudFNjb3BlID0gcGFyZW50UnVsZSA9IGhvc3RSdWxlO1xuXHRcdFx0XHRob3N0UnVsZS5wYXJlbnRTdHlsZVNoZWV0ID0gc3R5bGVTaGVldDtcblx0XHRcdFx0YnVmZmVyID0gXCJcIjtcblx0XHRcdFx0c3RhdGUgPSBcImJlZm9yZS1zZWxlY3RvclwiO1xuXHRcdFx0fSBlbHNlIGlmIChzdGF0ZSA9PT0gXCJmb250RmFjZVJ1bGUtYmVnaW5cIikge1xuXHRcdFx0XHRpZiAocGFyZW50UnVsZSkge1xuXHRcdFx0XHRcdGZvbnRGYWNlUnVsZS5wYXJlbnRSdWxlID0gcGFyZW50UnVsZTtcblx0XHRcdFx0fVxuXHRcdFx0XHRmb250RmFjZVJ1bGUucGFyZW50U3R5bGVTaGVldCA9IHN0eWxlU2hlZXQ7XG5cdFx0XHRcdHN0eWxlUnVsZSA9IGZvbnRGYWNlUnVsZTtcblx0XHRcdFx0YnVmZmVyID0gXCJcIjtcblx0XHRcdFx0c3RhdGUgPSBcImJlZm9yZS1uYW1lXCI7XG5cdFx0XHR9IGVsc2UgaWYgKHN0YXRlID09PSBcImtleWZyYW1lc1J1bGUtYmVnaW5cIikge1xuXHRcdFx0XHRrZXlmcmFtZXNSdWxlLm5hbWUgPSBidWZmZXIudHJpbSgpO1xuXHRcdFx0XHRpZiAocGFyZW50UnVsZSkge1xuXHRcdFx0XHRcdGtleWZyYW1lc1J1bGUucGFyZW50UnVsZSA9IHBhcmVudFJ1bGU7XG5cdFx0XHRcdH1cblx0XHRcdFx0a2V5ZnJhbWVzUnVsZS5wYXJlbnRTdHlsZVNoZWV0ID0gc3R5bGVTaGVldDtcblx0XHRcdFx0Y3VycmVudFNjb3BlID0gcGFyZW50UnVsZSA9IGtleWZyYW1lc1J1bGU7XG5cdFx0XHRcdGJ1ZmZlciA9IFwiXCI7XG5cdFx0XHRcdHN0YXRlID0gXCJrZXlmcmFtZVJ1bGUtYmVnaW5cIjtcblx0XHRcdH0gZWxzZSBpZiAoc3RhdGUgPT09IFwia2V5ZnJhbWVSdWxlLWJlZ2luXCIpIHtcblx0XHRcdFx0c3R5bGVSdWxlID0gbmV3IENTU09NLkNTU0tleWZyYW1lUnVsZSgpO1xuXHRcdFx0XHRzdHlsZVJ1bGUua2V5VGV4dCA9IGJ1ZmZlci50cmltKCk7XG5cdFx0XHRcdHN0eWxlUnVsZS5fX3N0YXJ0cyA9IGk7XG5cdFx0XHRcdGJ1ZmZlciA9IFwiXCI7XG5cdFx0XHRcdHN0YXRlID0gXCJiZWZvcmUtbmFtZVwiO1xuXHRcdFx0fSBlbHNlIGlmIChzdGF0ZSA9PT0gXCJkb2N1bWVudFJ1bGUtYmVnaW5cIikge1xuXHRcdFx0XHQvLyBGSVhNRTogd2hhdCBpZiB0aGlzICd7JyBpcyBpbiB0aGUgdXJsIHRleHQgb2YgdGhlIG1hdGNoIGZ1bmN0aW9uP1xuXHRcdFx0XHRkb2N1bWVudFJ1bGUubWF0Y2hlci5tYXRjaGVyVGV4dCA9IGJ1ZmZlci50cmltKCk7XG5cdFx0XHRcdGlmIChwYXJlbnRSdWxlKSB7XG5cdFx0XHRcdFx0ZG9jdW1lbnRSdWxlLnBhcmVudFJ1bGUgPSBwYXJlbnRSdWxlO1xuXHRcdFx0XHR9XG5cdFx0XHRcdGN1cnJlbnRTY29wZSA9IHBhcmVudFJ1bGUgPSBkb2N1bWVudFJ1bGU7XG5cdFx0XHRcdGRvY3VtZW50UnVsZS5wYXJlbnRTdHlsZVNoZWV0ID0gc3R5bGVTaGVldDtcblx0XHRcdFx0YnVmZmVyID0gXCJcIjtcblx0XHRcdFx0c3RhdGUgPSBcImJlZm9yZS1zZWxlY3RvclwiO1xuXHRcdFx0fVxuXHRcdFx0YnJlYWs7XG5cblx0XHRjYXNlIFwiOlwiOlxuXHRcdFx0aWYgKHN0YXRlID09PSBcIm5hbWVcIikge1xuXHRcdFx0XHRuYW1lID0gYnVmZmVyLnRyaW0oKTtcblx0XHRcdFx0YnVmZmVyID0gXCJcIjtcblx0XHRcdFx0c3RhdGUgPSBcImJlZm9yZS12YWx1ZVwiO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0YnVmZmVyICs9IGNoYXJhY3Rlcjtcblx0XHRcdH1cblx0XHRcdGJyZWFrO1xuXG5cdFx0Y2FzZSBcIihcIjpcblx0XHRcdGlmIChzdGF0ZSA9PT0gJ3ZhbHVlJykge1xuXHRcdFx0XHQvLyBpZSBjc3MgZXhwcmVzc2lvbiBtb2RlXG5cdFx0XHRcdGlmIChidWZmZXIudHJpbSgpID09PSAnZXhwcmVzc2lvbicpIHtcblx0XHRcdFx0XHR2YXIgaW5mbyA9IChuZXcgQ1NTT00uQ1NTVmFsdWVFeHByZXNzaW9uKHRva2VuLCBpKSkucGFyc2UoKTtcblxuXHRcdFx0XHRcdGlmIChpbmZvLmVycm9yKSB7XG5cdFx0XHRcdFx0XHRwYXJzZUVycm9yKGluZm8uZXJyb3IpO1xuXHRcdFx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdFx0XHRidWZmZXIgKz0gaW5mby5leHByZXNzaW9uO1xuXHRcdFx0XHRcdFx0aSA9IGluZm8uaWR4O1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0XHRzdGF0ZSA9ICd2YWx1ZS1wYXJlbnRoZXNpcyc7XG5cdFx0XHRcdFx0Ly9hbHdheXMgZW5zdXJlIHRoaXMgaXMgcmVzZXQgdG8gMSBvbiB0cmFuc2l0aW9uXG5cdFx0XHRcdFx0Ly9mcm9tIHZhbHVlIHRvIHZhbHVlLXBhcmVudGhlc2lzXG5cdFx0XHRcdFx0dmFsdWVQYXJlbnRoZXNpc0RlcHRoID0gMTtcblx0XHRcdFx0XHRidWZmZXIgKz0gY2hhcmFjdGVyO1xuXHRcdFx0XHR9XG5cdFx0XHR9IGVsc2UgaWYgKHN0YXRlID09PSAndmFsdWUtcGFyZW50aGVzaXMnKSB7XG5cdFx0XHRcdHZhbHVlUGFyZW50aGVzaXNEZXB0aCsrO1xuXHRcdFx0XHRidWZmZXIgKz0gY2hhcmFjdGVyO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0YnVmZmVyICs9IGNoYXJhY3Rlcjtcblx0XHRcdH1cblx0XHRcdGJyZWFrO1xuXG5cdFx0Y2FzZSBcIilcIjpcblx0XHRcdGlmIChzdGF0ZSA9PT0gJ3ZhbHVlLXBhcmVudGhlc2lzJykge1xuXHRcdFx0XHR2YWx1ZVBhcmVudGhlc2lzRGVwdGgtLTtcblx0XHRcdFx0aWYgKHZhbHVlUGFyZW50aGVzaXNEZXB0aCA9PT0gMCkgc3RhdGUgPSAndmFsdWUnO1xuXHRcdFx0fVxuXHRcdFx0YnVmZmVyICs9IGNoYXJhY3Rlcjtcblx0XHRcdGJyZWFrO1xuXG5cdFx0Y2FzZSBcIiFcIjpcblx0XHRcdGlmIChzdGF0ZSA9PT0gXCJ2YWx1ZVwiICYmIHRva2VuLmluZGV4T2YoXCIhaW1wb3J0YW50XCIsIGkpID09PSBpKSB7XG5cdFx0XHRcdHByaW9yaXR5ID0gXCJpbXBvcnRhbnRcIjtcblx0XHRcdFx0aSArPSBcImltcG9ydGFudFwiLmxlbmd0aDtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdGJ1ZmZlciArPSBjaGFyYWN0ZXI7XG5cdFx0XHR9XG5cdFx0XHRicmVhaztcblxuXHRcdGNhc2UgXCI7XCI6XG5cdFx0XHRzd2l0Y2ggKHN0YXRlKSB7XG5cdFx0XHRcdGNhc2UgXCJ2YWx1ZVwiOlxuXHRcdFx0XHRcdHN0eWxlUnVsZS5zdHlsZS5zZXRQcm9wZXJ0eShuYW1lLCBidWZmZXIudHJpbSgpLCBwcmlvcml0eSk7XG5cdFx0XHRcdFx0cHJpb3JpdHkgPSBcIlwiO1xuXHRcdFx0XHRcdGJ1ZmZlciA9IFwiXCI7XG5cdFx0XHRcdFx0c3RhdGUgPSBcImJlZm9yZS1uYW1lXCI7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgXCJhdFJ1bGVcIjpcblx0XHRcdFx0XHRidWZmZXIgPSBcIlwiO1xuXHRcdFx0XHRcdHN0YXRlID0gXCJiZWZvcmUtc2VsZWN0b3JcIjtcblx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0Y2FzZSBcImltcG9ydFJ1bGVcIjpcblx0XHRcdFx0XHRpbXBvcnRSdWxlID0gbmV3IENTU09NLkNTU0ltcG9ydFJ1bGUoKTtcblx0XHRcdFx0XHRpbXBvcnRSdWxlLnBhcmVudFN0eWxlU2hlZXQgPSBpbXBvcnRSdWxlLnN0eWxlU2hlZXQucGFyZW50U3R5bGVTaGVldCA9IHN0eWxlU2hlZXQ7XG5cdFx0XHRcdFx0aW1wb3J0UnVsZS5jc3NUZXh0ID0gYnVmZmVyICsgY2hhcmFjdGVyO1xuXHRcdFx0XHRcdHN0eWxlU2hlZXQuY3NzUnVsZXMucHVzaChpbXBvcnRSdWxlKTtcblx0XHRcdFx0XHRidWZmZXIgPSBcIlwiO1xuXHRcdFx0XHRcdHN0YXRlID0gXCJiZWZvcmUtc2VsZWN0b3JcIjtcblx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0ZGVmYXVsdDpcblx0XHRcdFx0XHRidWZmZXIgKz0gY2hhcmFjdGVyO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0fVxuXHRcdFx0YnJlYWs7XG5cblx0XHRjYXNlIFwifVwiOlxuXHRcdFx0c3dpdGNoIChzdGF0ZSkge1xuXHRcdFx0XHRjYXNlIFwidmFsdWVcIjpcblx0XHRcdFx0XHRzdHlsZVJ1bGUuc3R5bGUuc2V0UHJvcGVydHkobmFtZSwgYnVmZmVyLnRyaW0oKSwgcHJpb3JpdHkpO1xuXHRcdFx0XHRcdHByaW9yaXR5ID0gXCJcIjtcblx0XHRcdFx0XHQvKiBmYWxscyB0aHJvdWdoICovXG5cdFx0XHRcdGNhc2UgXCJiZWZvcmUtbmFtZVwiOlxuXHRcdFx0XHRjYXNlIFwibmFtZVwiOlxuXHRcdFx0XHRcdHN0eWxlUnVsZS5fX2VuZHMgPSBpICsgMTtcblx0XHRcdFx0XHRpZiAocGFyZW50UnVsZSkge1xuXHRcdFx0XHRcdFx0c3R5bGVSdWxlLnBhcmVudFJ1bGUgPSBwYXJlbnRSdWxlO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0XHRzdHlsZVJ1bGUucGFyZW50U3R5bGVTaGVldCA9IHN0eWxlU2hlZXQ7XG5cdFx0XHRcdFx0Y3VycmVudFNjb3BlLmNzc1J1bGVzLnB1c2goc3R5bGVSdWxlKTtcblx0XHRcdFx0XHRidWZmZXIgPSBcIlwiO1xuXHRcdFx0XHRcdGlmIChjdXJyZW50U2NvcGUuY29uc3RydWN0b3IgPT09IENTU09NLkNTU0tleWZyYW1lc1J1bGUpIHtcblx0XHRcdFx0XHRcdHN0YXRlID0gXCJrZXlmcmFtZVJ1bGUtYmVnaW5cIjtcblx0XHRcdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRcdFx0c3RhdGUgPSBcImJlZm9yZS1zZWxlY3RvclwiO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0Y2FzZSBcImtleWZyYW1lUnVsZS1iZWdpblwiOlxuXHRcdFx0XHRjYXNlIFwiYmVmb3JlLXNlbGVjdG9yXCI6XG5cdFx0XHRcdGNhc2UgXCJzZWxlY3RvclwiOlxuXHRcdFx0XHRcdC8vIEVuZCBvZiBtZWRpYS9kb2N1bWVudCBydWxlLlxuXHRcdFx0XHRcdGlmICghcGFyZW50UnVsZSkge1xuXHRcdFx0XHRcdFx0cGFyc2VFcnJvcihcIlVuZXhwZWN0ZWQgfVwiKTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0Y3VycmVudFNjb3BlLl9fZW5kcyA9IGkgKyAxO1xuXHRcdFx0XHRcdC8vIE5lc3RpbmcgcnVsZXMgYXJlbid0IHN1cHBvcnRlZCB5ZXRcblx0XHRcdFx0XHRzdHlsZVNoZWV0LmNzc1J1bGVzLnB1c2goY3VycmVudFNjb3BlKTtcblx0XHRcdFx0XHRjdXJyZW50U2NvcGUgPSBzdHlsZVNoZWV0O1xuXHRcdFx0XHRcdHBhcmVudFJ1bGUgPSBudWxsO1xuXHRcdFx0XHRcdGJ1ZmZlciA9IFwiXCI7XG5cdFx0XHRcdFx0c3RhdGUgPSBcImJlZm9yZS1zZWxlY3RvclwiO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0fVxuXHRcdFx0YnJlYWs7XG5cblx0XHRkZWZhdWx0OlxuXHRcdFx0c3dpdGNoIChzdGF0ZSkge1xuXHRcdFx0XHRjYXNlIFwiYmVmb3JlLXNlbGVjdG9yXCI6XG5cdFx0XHRcdFx0c3RhdGUgPSBcInNlbGVjdG9yXCI7XG5cdFx0XHRcdFx0c3R5bGVSdWxlID0gbmV3IENTU09NLkNTU1N0eWxlUnVsZSgpO1xuXHRcdFx0XHRcdHN0eWxlUnVsZS5fX3N0YXJ0cyA9IGk7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgXCJiZWZvcmUtbmFtZVwiOlxuXHRcdFx0XHRcdHN0YXRlID0gXCJuYW1lXCI7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgXCJiZWZvcmUtdmFsdWVcIjpcblx0XHRcdFx0XHRzdGF0ZSA9IFwidmFsdWVcIjtcblx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0Y2FzZSBcImltcG9ydFJ1bGUtYmVnaW5cIjpcblx0XHRcdFx0XHRzdGF0ZSA9IFwiaW1wb3J0UnVsZVwiO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0fVxuXHRcdFx0YnVmZmVyICs9IGNoYXJhY3Rlcjtcblx0XHRcdGJyZWFrO1xuXHRcdH1cblx0fVxuXG5cdHJldHVybiBzdHlsZVNoZWV0O1xufTtcblxuXG4vLy5Db21tb25KU1xuZXhwb3J0cy5wYXJzZSA9IENTU09NLnBhcnNlO1xuLy8gVGhlIGZvbGxvd2luZyBtb2R1bGVzIGNhbm5vdCBiZSBpbmNsdWRlZCBzb29uZXIgZHVlIHRvIHRoZSBtdXR1YWwgZGVwZW5kZW5jeSB3aXRoIHBhcnNlLmpzXG4vLy9Db21tb25KU1xuLyoqXG4gKiBQcm9kdWNlcyBhIGRlZXAgY29weSBvZiBzdHlsZXNoZWV0IOKAlCB0aGUgaW5zdGFuY2UgdmFyaWFibGVzIG9mIHN0eWxlc2hlZXQgYXJlIGNvcGllZCByZWN1cnNpdmVseS5cbiAqIEBwYXJhbSB7Q1NTU3R5bGVTaGVldHxDU1NPTS5DU1NTdHlsZVNoZWV0fSBzdHlsZXNoZWV0XG4gKiBAbm9zaWRlZWZmZWN0c1xuICogQHJldHVybiB7Q1NTT00uQ1NTU3R5bGVTaGVldH1cbiAqL1xuQ1NTT00uY2xvbmUgPSBmdW5jdGlvbiBjbG9uZShzdHlsZXNoZWV0KSB7XG5cblx0dmFyIGNsb25lZCA9IG5ldyBDU1NPTS5DU1NTdHlsZVNoZWV0KCk7XG5cblx0dmFyIHJ1bGVzID0gc3R5bGVzaGVldC5jc3NSdWxlcztcblx0aWYgKCFydWxlcykge1xuXHRcdHJldHVybiBjbG9uZWQ7XG5cdH1cblxuXHR2YXIgUlVMRV9UWVBFUyA9IHtcblx0XHQxOiBDU1NPTS5DU1NTdHlsZVJ1bGUsXG5cdFx0NDogQ1NTT00uQ1NTTWVkaWFSdWxlLFxuXHRcdC8vMzogQ1NTT00uQ1NTSW1wb3J0UnVsZSxcblx0XHQvLzU6IENTU09NLkNTU0ZvbnRGYWNlUnVsZSxcblx0XHQvLzY6IENTU09NLkNTU1BhZ2VSdWxlLFxuXHRcdDg6IENTU09NLkNTU0tleWZyYW1lc1J1bGUsXG5cdFx0OTogQ1NTT00uQ1NTS2V5ZnJhbWVSdWxlXG5cdH07XG5cblx0Zm9yICh2YXIgaT0wLCBydWxlc0xlbmd0aD1ydWxlcy5sZW5ndGg7IGkgPCBydWxlc0xlbmd0aDsgaSsrKSB7XG5cdFx0dmFyIHJ1bGUgPSBydWxlc1tpXTtcblx0XHR2YXIgcnVsZUNsb25lID0gY2xvbmVkLmNzc1J1bGVzW2ldID0gbmV3IFJVTEVfVFlQRVNbcnVsZS50eXBlXSgpO1xuXG5cdFx0dmFyIHN0eWxlID0gcnVsZS5zdHlsZTtcblx0XHRpZiAoc3R5bGUpIHtcblx0XHRcdHZhciBzdHlsZUNsb25lID0gcnVsZUNsb25lLnN0eWxlID0gbmV3IENTU09NLkNTU1N0eWxlRGVjbGFyYXRpb24oKTtcblx0XHRcdGZvciAodmFyIGo9MCwgc3R5bGVMZW5ndGg9c3R5bGUubGVuZ3RoOyBqIDwgc3R5bGVMZW5ndGg7IGorKykge1xuXHRcdFx0XHR2YXIgbmFtZSA9IHN0eWxlQ2xvbmVbal0gPSBzdHlsZVtqXTtcblx0XHRcdFx0c3R5bGVDbG9uZVtuYW1lXSA9IHN0eWxlW25hbWVdO1xuXHRcdFx0XHRzdHlsZUNsb25lLl9pbXBvcnRhbnRzW25hbWVdID0gc3R5bGUuZ2V0UHJvcGVydHlQcmlvcml0eShuYW1lKTtcblx0XHRcdH1cblx0XHRcdHN0eWxlQ2xvbmUubGVuZ3RoID0gc3R5bGUubGVuZ3RoO1xuXHRcdH1cblxuXHRcdGlmIChydWxlLmhhc093blByb3BlcnR5KCdrZXlUZXh0JykpIHtcblx0XHRcdHJ1bGVDbG9uZS5rZXlUZXh0ID0gcnVsZS5rZXlUZXh0O1xuXHRcdH1cblxuXHRcdGlmIChydWxlLmhhc093blByb3BlcnR5KCdzZWxlY3RvclRleHQnKSkge1xuXHRcdFx0cnVsZUNsb25lLnNlbGVjdG9yVGV4dCA9IHJ1bGUuc2VsZWN0b3JUZXh0O1xuXHRcdH1cblxuXHRcdGlmIChydWxlLmhhc093blByb3BlcnR5KCdtZWRpYVRleHQnKSkge1xuXHRcdFx0cnVsZUNsb25lLm1lZGlhVGV4dCA9IHJ1bGUubWVkaWFUZXh0O1xuXHRcdH1cblxuXHRcdGlmIChydWxlLmhhc093blByb3BlcnR5KCdjc3NSdWxlcycpKSB7XG5cdFx0XHRydWxlQ2xvbmUuY3NzUnVsZXMgPSBjbG9uZShydWxlKS5jc3NSdWxlcztcblx0XHR9XG5cdH1cblxuXHRyZXR1cm4gY2xvbmVkO1xuXG59O1xuXG4vLy5Db21tb25KU1xuZXhwb3J0cy5jbG9uZSA9IENTU09NLmNsb25lO1xuLy8vQ29tbW9uSlNcbn0pKHRoaXMpO1xuIiwiLyoqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqXG5Db3B5cmlnaHQgMjAxNiAtIDIwMTZcbioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqL1xuLyogdjEuMC4wICovXG5cbi8qLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5CdWlsZGVy44Gu44OZ44O844K544Kv44Op44K5XG4tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0qL1xuICBleHBvcnQgZGVmYXVsdCBjbGFzcyBCdWlsZGVyIHtcblxuICAgIC8qKuOCs+ODs+OCueODiOODqeOCr+OCvyoqL1xuICAgIGNvbnN0cnVjdG9yKG9wdGlvbnMpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcbiAgICAgIHRoaXMuX29wdGlvbnMgPSBvcHRpb25zOy8v55Sf5oiQ44Kq44OX44K344On44OzXG4gICAgICB0aGlzLm5vZGVzID0gW107Ly/nlJ/miJDnianmoLzntI3jg5XjgqPjg7zjg6vjg4lcbiAgICAgIHRoaXMuYXR0cmlidXRlRGVsaW1pdGVyID1cIiBcIjsvL+WQhOODjuODvOODiemWk+OBruWMuuWIh+OCiuaWh+Wtl1xuICAgIH1cbiAgICBnZXROb2RlcyhhcmcpIHtcbiAgICAgIHJldHVybiB0aGlzLm5vZGVzLmpvaW4oYXJnIHx8ICdcXG4nKTtcbiAgICB9XG4gICAgYWRkTm9kZShub2RlKSB7XG4gICAgICB0aGlzLm5vZGVzLnB1c2gobm9kZSk7XG4gICAgfVxuICAgIC8qKlxuICAgICAgIGdldFJlc3VsdFxuICAgICAgIOeUn+aIkOe1kOaenOi/lOWNtOODoeOCveODg+ODiVxuICAgICAgIOeUn+aIkOe1kOaenOOCkuODqeODg+ODl+OBmeOCi+OBquOBqeOBruWPr+iDveOBjOW/heimgeOBquWgtOWQiOOBr+OCs+OCs+OBq+iomOi8ieiomOi8ieOBmeOCi1xuICAgICAqKi9cbiAgICBnZXRSZXN1bHQoYXJnKSB7XG4gICAgICByZXR1cm4oYCR7dGhpcy5nZXROb2RlcygpfWApO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAgIGJlZm9yZUNyZWF0ZUF0dHJpYnV0ZVxuICAgICAgIOWxnuaAp+ODjuODvOODieOBp+WQhEJ1aWxkZXLjgpLlkbzjgbPlh7rjgZnliY3jgasx5Zue44Gg44GR5a6f6KGM44GV44KM44G+44GZ44CCXG4gICAgICAg54m55a6a44Gu5bGe5oCn44KS5pu444GN5o+b44GI44KL44Go44GE44Gj44Gf44Kx44O844K544Gn5Yip55So44GX44Gm44GP44Gg44GV44GEXG5cbiAgICAqKi9cbiAgICBiZWZvcmVDcmVhdGVBdHRyaWJ1dGUoYXR0cmlidXRlcykge31cblxuICAgIC8qKlxuICAgICAgIGNyZWF0ZUF0dHJpYnV0ZV90ZXh0XG4gICAgICAg5bGe5oCn44OO44O844OJ44Gn5ZG844Gw44KM44G+44GZXG4gICAgICAga2V5OuWxnuaAp+WQjVxuICAgICAgIGF0dHJpYnV0ZTrjg47jg7zjg4lcblxuICAgICoqL1xuICAgIGNyZWF0ZUF0dHJpYnV0ZV90ZXh0KGtleSwgYXR0cmlidXRlKSB7fVxuXG4gICAgLy9jcmVhdGVBdHRyaWJ1dGVfa2V5b25seShrZXkpe31cbiAgICBjcmVhdGVBdHRyaWJ1dGUoa2V5LCBhdHRyaWJ1dGVzKXt9XG5cbiAgICAvKipcbiAgICAgICBjcmVhdGVBdHRyaWJ1dGVfc2NyaXB0XG4gICAgICAgU2NyaXB044K/44Kk44OX44Gu5bGe5oCn44OO44O844OJ44Gn5ZG844Gw44KM44G+44GZXG4gICAgICAgYXR0cmlidXRl44GMU2NyaXB044K/44Kk44OX44Gu5aC05ZCI44Gr5ZG844Gz5Ye644GV44KM44G+44GZXG4gICAgICAga2V5OuWxnuaAp+WQjVxuICAgICAgIGF0dHJpYnV0ZTrjg47jg7zjg4lcblxuICAgICoqL1xuICAgIGNyZWF0ZUF0dHJpYnV0ZV9zY3JpcHQoa2V5LCBhdHRyaWJ1dGUpIHt9XG5cbiAgICBiZWZvcmVDcmVhdGVUYWdFbGVtZW50KHNyYywgaXNDb250YWluZXIsc3RhdGUpIHt9XG5cbiAgICAvKipcbiAgICAgICBjcmVhdGVUYWdFbGVtZW50X29wZW5cbiAgICAgICDjgr/jgrDplovlp4vjga7jg47jg7zjg4njgaflkbzjgbDjgozjgb7jgZlcbiAgICAgICBzcmM6e25hbWU644K/44Kw5ZCN44CBYXR0cmlidXRlc++8muODjuODvOODieOBq+WQq+OBvuOCjOOCi+WxnuaAp++8iE1BUO+8iX1cbiAgICAgICBhdHRyaWJ1dGVzOuODjuODvOODieOBq+WQq+OBvuOCjOOCi+WxnuaAp+OBjOWFpeOBo+OBpuOBvuOBmVxuICAgICAgIGlzQ29udGFpbmVyOuWtkOimgee0oOOCkuWQq+OCgOWgtOWQiOOBr3RydWXjgavjgarjgorjgb7jgZnjgIJcbiAgICAgICBzdGF0ZTp7ZGVwdGg644Kk44Oz44OH44Oz44OI5pWwfVxuXG4gICAgKiovXG4gICAgY3JlYXRlVGFnRWxlbWVudF9vcGVuKHNyYywgYXR0cmlidXRlcywgaXNDb250YWluZXIsc3RhdGUpIHt9XG5cbiAgICAvKipcbiAgICAgICBjcmVhdGVUYWdFbGVtZW50X2Nsb3NlXG4gICAgICAg44K/44Kw57WC5LqG44Gu44OO44O844OJ44Gn5ZG844Gw44KM44G+44GZXG4gICAgICAgc3JjOntuYW1lOuOCv+OCsOWQjX1cbiAgICAgICBzdGF0ZTp7ZGVwdGg644Kk44Oz44OH44Oz44OI5pWwfVxuXG4gICAgKiovXG4gICAgY3JlYXRlVGFnRWxlbWVudF9jbG9zZShzcmMsc3RhdGUpIHt9XG5cbiAgICBiZWZvcmVDcmVhdGVOb2RlcyhzcmMsc3RhdGUpIHt9XG5cbiAgICAvKipcbiAgICAgICBjcmVhdGVUZXh0RWxlbWVudFxuICAgICAgIOODhuOCreOCueODiOOCv+OCpOODl+OBruacq+err+ODjuODvOODieOBp+WRvOOBsOOCjOOBvuOBmVxuICAgICAgIHNyYzp7ZGF0YTrjg4bjgq3jgrnjg4h9XG4gICAgICAgc3RhdGU6e2RlcHRoOuOCpOODs+ODh+ODs+ODiOaVsH1cblxuICAgICoqL1xuICAgIGNyZWF0ZVRleHRFbGVtZW50KHNyYyxzdGF0ZSkge31cblxuICAgIGNyZWF0ZUNvbW1lbnRFbGVtZW50KHNyYyxzdGF0ZSkge31cbiAgICBiZWZvcmVDcmVhdGVTY3JpcHRFbGVtZW50KHNyYywgaXNDb250YWluZXIsc3RhdGUpIHt9XG4gICAgY3JlYXRlU2NyaXB0RWxlbWVudF9vcGVuKHNyYywgaXNDb250YWluZXIsc3RhdGUpIHt9XG4gICAgY3JlYXRlU2NyaXB0RWxlbWVudF9jbG9zZShzcmMsc3RhdGUpIHt9XG5cbiAgICAvKipcbiAgICAgICBiZWZvcmVDb21waWxlXG4gICAgICAg5ZCEQnVpbGRlcuOCkuWRvOOBs+WHuuOBmeWJjeOBqzHlm57jgaDjgZHlrp/ooYzjgZXjgozjgb7jgZnjgIJcbiAgICAgICDnibnlrprjga7jg47jg7zjg4njgpLmm7jjgY3mj5vjgYjjgovjgajjgYTjgaPjgZ/jgrHjg7zjgrnjgafliKnnlKjjgZfjgabjgY/jgaDjgZXjgYRcblxuICAgICoqL1xuICAgIGJlZm9yZUNvbXBpbGUoc3JjKSB7fVxuICB9XG4iLCIvKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKipcbkNvcHlyaWdodCAyMDE2IC0gMjAxNlxuKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKiovXG4vKiB2MS4wLjAgKi9cblxuXG5pbXBvcnQgQnVpbGRlciBmcm9tICcuL0J1aWxkZXIuYmFiZWwuanMnXG5cbi8qLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5DU1NCdWlsZGVyXG5odG1s44Gr5oyH5a6a44GV44KM44Gfc3R5bGXjgpJDU1PjgavliIbpm6LjgZfjgb7jgZnjgIJcbi0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLSovXG4gIGV4cG9ydCBkZWZhdWx0IGNsYXNzIENTU0J1aWxkZXIgZXh0ZW5kcyBCdWlsZGVye1xuXG4gICAgY3JlYXRlQXR0cmlidXRlKGtleSxhdHRyaWJ1dGVzKSB7XG4gICAgICBpZihrZXk9PSdzdHlsZScpe1xuICAgICAgICByZXR1cm4oYCR7YXR0cmlidXRlcy5qb2luKCcnKX1gKTtcbiAgICAgIH1cbiAgICB9XG4gICAgLyoqXG4gICAgICAgY3JlYXRlQXR0cmlidXRlX3RleHRcbiAgICAgICDlsZ7mgKfjg47jg7zjg4njgaflkbzjgbDjgozjgb7jgZlcbiAgICAgICDjgZPjga5CdWlsZGVy44Gn44Gvc3R5bGXlsZ7mgKfjga7loLTlkIjjga/lgKTjgpLov5TjgZfjgb7jgZlcblxuICAgICoqL1xuICAgIGNyZWF0ZUF0dHJpYnV0ZV90ZXh0KGtleSwgYXR0cmlidXRlLHN0YXRlKSB7XG4gICAgICBpZihrZXk9PSdzdHlsZScpe1xuICAgICAgICAgcmV0dXJuKGAke2F0dHJpYnV0ZS5kYXRhfHwnJ31gKTsgLy9DU1Pjga7opoHntKDjgIDkvos6aGVpZ2h0OjMwcHg7XG4gICAgICB9XG4gICAgfTtcbiAgICBjcmVhdGVBdHRyaWJ1dGVfc2NyaXB0KGtleSwgYXR0cmlidXRlLHN0YXRlKSB7XG4gICAgICBpZihrZXk9PSdzdHlsZScpe1xuICAgICAgICByZXR1cm4oYCR7YXR0cmlidXRlLmRhdGF8fCcnfWApO1xuICAgICAgfVxuICAgIH07XG5cbiAgICAvKipcbiAgICAgICBjcmVhdGVUYWdFbGVtZW50X29wZW5cbiAgICAgICDjgr/jgrDplovlp4vjga7jg47jg7zjg4njgaflkbzjgbDjgozjgb7jgZlcbiAgICAgICBzcmM6e25hbWU644K/44Kw5ZCN44CBYXR0cmlidXRlc++8muODjuODvOODieOBq+WQq+OBvuOCjOOCi+WxnuaAp++8iE1BUO+8iX1cbiAgICAgICBhdHRyaWJ1dGVzOuODjuODvOODieOBq+WQq+OBvuOCjOOCi+WxnuaAp+OBjOWFpeOBo+OBpuOBvuOBmVxuICAgICAgIGlzQ29udGFpbmVyOuWtkOimgee0oOOCkuWQq+OCgOWgtOWQiOOBr3RydWXjgavjgarjgorjgb7jgZnjgIJcbiAgICAgICBzdGF0ZTp7ZGVwdGg644Kk44Oz44OH44Oz44OI5pWwfVxuXG4gICAgKiovXG4gICAgY3JlYXRlVGFnRWxlbWVudF9vcGVuKHNyYywgYXR0cmlidXRlcywgaXNDb250YWluZXIsc3RhdGUpIHtcbiAgICAgIGlmKCFzcmMuYXR0cmlidXRlcykgcmV0dXJuO1xuICAgICAgdmFyIGlkID0gJyc7XG4gICAgICBpZihzcmMuYXR0cmlidXRlc1snaWQnXSl7IC8vaWTmjIflrprjgYzjgYLjgovloLTlkIjjga7jgb9DU1PljJbjgZfjgb7jgZnjgIJcbiAgICAgICAgc3JjLmF0dHJpYnV0ZXNbJ2lkJ10uZm9yRWFjaChmdW5jdGlvbihfc3JjKSB7XG4gICAgICAgICAgICBpZihfc3JjLnR5cGU9PSd0ZXh0JykgaWQgPSBgJHtpZH0ke19zcmMuZGF0YX1gO1xuICAgICAgICAgICAgaWYoX3NyYy50eXBlPT0nc2NyaXB0JyAmJiBfc3JjLmxhbmdOYW1lPT0gJ3NpbmdsZU11c3RhY2hlJyApIGlkID0gYCR7aWR9eyR7X3NyYy5kYXRhfX1gO1xuICAgICAgICB9LCB0aGlzKTtcbiAgICAgIH1cbiAgICAgIGlmKGlkKXt0aGlzLm5vZGVzLnB1c2goYFxuICAgICAgICAuJHtpZH0ge1xuICAgICAgICAgICR7JyAnK2F0dHJpYnV0ZXN9XG4gICAgICAgIH1gKTtcbiAgICAgICAgZGVsZXRlIHNyYy5hdHRyaWJ1dGVzWydzdHlsZSddO1xuICAgICAgfVxuICAgIH1cbiAgfTtcbiIsIi8qKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKlxuQ29weXJpZ2h0IDIwMTYgLSAyMDE2XG4qKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKi9cbi8qIHYxLjAuMCAqL1xuXG5cbmltcG9ydCBCdWlsZGVyIGZyb20gJy4vQnVpbGRlci5iYWJlbC5qcydcblxuLyotLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkRlYnVnQnVpbGRlclxuLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tKi9cbiAgZXhwb3J0IGRlZmF1bHQgY2xhc3MgRGVidWdCdWlsZGVyIGV4dGVuZHMgQnVpbGRlcntcblxuICAgIC8qKlxuICAgICAgIGJlZm9yZUNvbXBpbGVcbiAgICAgICDlkIRCdWlsZGVy44KS5ZG844Gz5Ye644GZ5YmN44GrMeWbnuOBoOOBkeWun+ihjOOBleOCjOOBvuOBmeOAglxuICAgICAgIOOBk+OBruOCv+OCpOODn+ODs+OCsOOBp2h0bWzlhoXjga53ZWJDb21wb25lbnTlrprnvqnjgpLlj5blvpfjgZfjgabliKnnlKjlj6/og73jgarlvaLlvI/jgavlpInmj5vjgZfjgb7jgZnjgIJcbiAgICAqKi9cbiAgICBiZWZvcmVDb21waWxlKHNyYyl7XG4gICAgICBjb25zb2xlLmxvZygnRGVidWdCdWlsZGVyJyxzcmMpO1xuICAgIH1cbiAgfTtcbiIsIi8qKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKlxuQ29weXJpZ2h0IDIwMTYgLSAyMDE2XG4qKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKi9cbi8qIHYxLjAuMCAqL1xuXG5pbXBvcnQgQnVpbGRlciBmcm9tICcuL0J1aWxkZXIuYmFiZWwuanMnXG5cbiAgZXhwb3J0IGRlZmF1bHQgY2xhc3MgSHRtbEJ1aWxkZXIgZXh0ZW5kcyBCdWlsZGVye1xuICAgICAgY29uc3RydWN0b3IoKSB7XG4gICAgICAgIHN1cGVyKClcbiAgICAgICAgdGhpcy5lbXB0eVRhZ3MgPSB7YXJlYTogMSwgYmFzZTogMSwgYmFzZWZvbnQ6IDEsIGJyOiAxLCBjb2w6IDEsIGZyYW1lOiAxLCBocjogMSwgaW1nOiAxLCBpbnB1dDogMSwgaXNpbmRleDogMSwgbGluazogMSwgbWV0YTogMSwgcGFyYW06IDEsIGVtYmVkOiAxLCAnP3htbCc6IDEsIHdicjogMX1cbiAgICAgIH1cblxuICAgICAgY3JlYXRlQXR0cmlidXRlKGtleSxhdHRyaWJ1dGVzKSB7XG4gICAgICAgIGlmKGF0dHJpYnV0ZXMubGVuZ3RoPT0wKSByZXR1cm4oYCR7a2V5fWApO1xuICAgICAgICByZXR1cm4oYCR7a2V5fT0nJHthdHRyaWJ1dGVzLmpvaW4oJycpfSdgKTtcbiAgICAgIH1cbiAgICAgIGNyZWF0ZUF0dHJpYnV0ZV90ZXh0KGtleSwgYXR0cmlidXRlLHN0YXRlKSB7XG4gICAgICAgIHJldHVybihgJHthdHRyaWJ1dGUuZGF0YXx8Jyd9YCk7XG4gICAgICB9XG4gICAgICBjcmVhdGVBdHRyaWJ1dGVfc2NyaXB0KGtleSwgYXR0cmlidXRlLHN0YXRlKSB7XG4gICAgICAgIHJldHVybihgeyR7YXR0cmlidXRlLmRhdGF8fCcnfX1gKTtcbiAgICAgIH1cbiAgICAgIFxuICAgICAgLy90b2RvIGNyZWF0ZUNvbW1lbnRFbGVtZW50KHNyYyxzdGF0ZSkge31cbiAgICAgIGNyZWF0ZUNvbW1lbnRFbGVtZW50KHNyYyxzdGF0ZSkge1xuICAgICAgICByZXR1cm4oYCR7QXJyYXkoc3RhdGUuZGVwdGgpLmpvaW4oJ1xcdCcpfTwhLS0gJHtzcmMuZGF0YX0gLS0+YCk7XG4gICAgICB9XG5cbiAgICAgIC8vdG9kbyBpc0NvbnRhaW5lcuOBr+WPr+iDveOBqnRhZ+OBjOaxuuOBvuOBo+OBpuOBhOOCi+OBruOBp+OAgeOBneOBk+OCkuiAg+aFruOBl+OBquOBhOOBqGRvbeOBjOWjiuOCjOOCi1xuICAgICAgY3JlYXRlVGFnRWxlbWVudF9vcGVuKHNyYywgYXR0cmlidXRlcywgaXNDb250YWluZXIsc3RhdGUpIHtcbiAgICAgICAgaWYoc3JjLm5hbWU9PSdzY3JpcHQnKXtcbiAgICAgICAgICByZXR1cm4oYCR7QXJyYXkoc3RhdGUuZGVwdGgpLmpvaW4oJ1xcdCcpfTwke3NyYy5uYW1lfSR7YXR0cmlidXRlc30+JHtpc0NvbnRhaW5lcj8nJzonPC8nK3NyYy5uYW1lKyc+J31gKTtcbiAgICAgICAgfVxuICAgICAgICBsZXQgZW1wdHlUYWdGbGcgPSB0aGlzLmVtcHR5VGFnc1tzcmMubmFtZV18fGZhbHNlXG4gICAgICAgIGxldCByZXFDbG9zZVRhZyA9ICFpc0NvbnRhaW5lciAmJiAhZW1wdHlUYWdGbGdcbiAgICAgICAgbGV0IGNsb3NlVGFnID0gcmVxQ2xvc2VUYWcgPyBgPC8ke3NyYy5uYW1lfT5gIDogJydcbiAgICAgICAgcmV0dXJuKGAke0FycmF5KHN0YXRlLmRlcHRoKS5qb2luKCdcXHQnKX08JHtzcmMubmFtZX0ke2F0dHJpYnV0ZXN9JHtlbXB0eVRhZ0ZsZz8nIC8nOiAnJ30+JHtyZXFDbG9zZVRhZz8gY2xvc2VUYWcgOiAnJ31gKTtcbiAgICAgIH1cbiAgICAgIGNyZWF0ZVRhZ0VsZW1lbnRfY2xvc2Uoc3JjLHN0YXRlKSB7XG4gICAgICAgIHJldHVybihgJHtBcnJheShzdGF0ZS5kZXB0aCkuam9pbignXFx0Jyl9PC8ke3NyYy5uYW1lfT5gKTtcbiAgICAgIH1cbiAgICAgIGNyZWF0ZVRleHRFbGVtZW50KHNyYyxzdGF0ZSkge1xuICAgICAgICByZXR1cm4oYCR7QXJyYXkoc3RhdGUuZGVwdGgpLmpvaW4oJ1xcdCcpfSR7c3JjLmRhdGF9YCk7XG4gICAgICB9XG4gICAgICBjcmVhdGVTY3JpcHRFbGVtZW50X29wZW4oc3JjLCBpc0NvbnRhaW5lcixzdGF0ZSl7XG4gICAgICAgIGlmKCFpc0NvbnRhaW5lcikgcmV0dXJuKGAke0FycmF5KHN0YXRlLmRlcHRoKS5qb2luKCdcXHQnKX17JHtzcmMuZGF0YX19YCk7XG4gICAgICB9XG4gIH1cbiIsIlxuaW1wb3J0IEJ1aWxkZXIgZnJvbSAnLi9CdWlsZGVyLmJhYmVsLmpzJ1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBJbmNyZW1lbnRhbERvbUJ1aWxkZXIgZXh0ZW5kcyBCdWlsZGVye1xuICAgIGNyZWF0ZUF0dHJpYnV0ZShrZXksYXR0cmlidXRlcykge1xuICAgICAgcmV0dXJuKGAke2F0dHJpYnV0ZXMuam9pbignICcpfWApO1xuICAgIH1cbiAgICBjcmVhdGVBdHRyaWJ1dGVfdGV4dChrZXksIGF0dHJpYnV0ZSxzdGF0ZSkge1xuICAgICAgcmV0dXJuKGAke2tleX09XFxcXCcke2F0dHJpYnV0ZS5kYXRhfVxcXFwnYCk7XG4gICAgfTtcbiAgICBjcmVhdGVBdHRyaWJ1dGVfc2NyaXB0KGtleSwgYXR0cmlidXRlLHN0YXRlKSB7XG4gICAgICByZXR1cm4oYCR7a2V5fT0nKyR7YXR0cmlidXRlLmRhdGF9KydgKTtcbiAgICB9O1xuICAgIGNyZWF0ZVRhZ0VsZW1lbnRfb3BlbihzcmMsIGF0dHJpYnV0ZXMsIGlzQ29udGFpbmVyLHN0YXRlKSB7XG4gICAgICByZXR1cm4oYCR7QXJyYXkoc3RhdGUuZGVwdGgpLmpvaW4oJ1xcdCcpfSR7aXNDb250YWluZXI/J2VsZW1lbnRPcGVuJzonZWxlbWVudFZvaWQnfSgnJHtzcmMubmFtZX0nLCAnJywnJHthdHRyaWJ1dGVzfScpOy8vICR7c3RhdGUubm9kZXMubGVuZ3RofS8ke3N0YXRlLm5vZGVzLnBvc31gKTtcbiAgICB9XG4gICAgY3JlYXRlVGFnRWxlbWVudF9jbG9zZShzcmMsc3RhdGUpIHtcbiAgICAgIHJldHVybihgJHtBcnJheShzdGF0ZS5kZXB0aCkuam9pbignXFx0Jyl9ZWxlbWVudENsb3NlKCcke3NyYy5uYW1lfScpOy8vICR7c3RhdGUubm9kZXMubGVuZ3RofS8ke3N0YXRlLm5vZGVzLnBvc30gYCk7XG4gICAgfVxuICAgIGNyZWF0ZVRleHRFbGVtZW50KHNyYyxzdGF0ZSkge1xuICAgICAgcmV0dXJuKGAke0FycmF5KHN0YXRlLmRlcHRoKS5qb2luKCdcXHQnKX10ZXh0KCcke3NyYy5kYXRhLnJlcGxhY2UoL1xcbi9nLFwiXCIpLnJlcGxhY2UoL1xcJy9nLFwiXFxcXFxcJ1wiKX0nKTsgYCk7XG4gICAgfVxuICAgIGNyZWF0ZUNvbW1lbnRFbGVtZW50KHNyYyxzdGF0ZSkge1xuICAgICAgcmV0dXJuKGAke0FycmF5KHN0YXRlLmRlcHRoKS5qb2luKCdcXHQnKX0vKiAke3NyYy5kYXRhLnJlcGxhY2UoL1xcbi9nLFwiXCIpLnJlcGxhY2UoL1xcJy9nLFwiXFxcXFxcJ1wiKX0gKi9gKTtcbiAgICB9XG4gICAgY3JlYXRlU2NyaXB0RWxlbWVudF9vcGVuKHNyYywgaXNDb250YWluZXIsc3RhdGUpIHtcbiAgICAgIGlmIChzcmMubmFtZSA9PSAnaWYnKSB7XG4gICAgICAgIHJldHVybihgJHtBcnJheShzdGF0ZS5kZXB0aCkuam9pbignXFx0Jyl9aWYoICR7c3JjLmRhdGF9KXsgYCk7XG4gICAgICB9XG4gICAgICBpZiAoc3JjLm5hbWUgPT0gJ2VhY2gnKSB7XG4gICAgICAgIHJldHVybihgJHtBcnJheShzdGF0ZS5kZXB0aCkuam9pbignXFx0Jyl9ZWFjaCggJHtzcmMuZGF0YX0peyBgKTtcbiAgICAgIH1cbiAgICAgICAgcmV0dXJuKGAke0FycmF5KHN0YXRlLmRlcHRoKS5qb2luKCdcXHQnKX10ZXh0KCAke3NyYy5kYXRhfSkgYCk7XG4gICAgfVxuICAgIGNyZWF0ZVNjcmlwdEVsZW1lbnRfY2xvc2Uoc3JjLHN0YXRlKSB7XG4gICAgICByZXR1cm4oYCR7QXJyYXkoc3RhdGUuZGVwdGgpLmpvaW4oJ1xcdCcpfX0pO2ApO1xuICAgIH1cbn1cbiIsIi8qKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKlxuQ29weXJpZ2h0IDIwMTYgLSAyMDE3XG4qKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKi9cbi8qIHYxLjAuMCAqL1xuXG5pbXBvcnQgQnVpbGRlciBmcm9tICcuL0J1aWxkZXIuYmFiZWwuanMnXG5cbiAgZXhwb3J0IGRlZmF1bHQgY2xhc3MgUmVhY3RDb21wb25lbnRCdWlsZGVyIGV4dGVuZHMgQnVpbGRlcntcbiAgICAvKirjgrPjg7Pjgrnjg4jjg6njgq/jgr8gKiovXG4gICAgY29uc3RydWN0b3Iob3B0aW9ucykge1xuICAgICAgc3VwZXIob3B0aW9ucyk7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB0aGlzLmVsZW1lbnRzID0gb3B0aW9ucy5lbGVtZW50c3x8e307XG4gICAgICB0aGlzLmVsZW1lbnROYW1lcyA9IG9wdGlvbnMuZWxlbWVudE5hbWVzfHxbXTsvL3dlYmNvbXBvbmVudOOBruS4gOimp1xuICAgICAgdGhpcy5hdHRyaWJ1dGVEZWxpbWl0ZXIgPVwiLFwiO1xuICAgIH1cbiAgICBjc3NUb0pzb24oY3NzKXtcbiAgICAgIHZhciBzdHlsZSA9IG5ldyBDU1NPTS5DU1NTdHlsZURlY2xhcmF0aW9uKCk7XG4gICAgICBzdHlsZS5jc3NUZXh0PWNzcztcbiAgICAgIHZhciByZXQgPSB7fTtcbiAgICAgIGZvcih2YXIgaT0wO2k8c3R5bGUubGVuZ3RoO2krKyl7XG4gICAgICAgIHJldFtzdHlsZVtpXS5yZXBsYWNlKC9cXC0vZywgJycpXT0gc3R5bGVbc3R5bGVbaV1dO1xuICAgICAgfVxuICAgICAgcmV0dXJuIEpTT04uc3RyaW5naWZ5KHJldCk7XG4gICAgfVxuICAgIHRvVXBwZXJGaXJzdExldHRlcihzdHIpIHtcbiAgICAgIHJldHVybiBzdHIuc3BsaXQoJy0nKS5tYXAoZnVuY3Rpb24oYmxvY2spe1xuICAgICAgICByZXR1cm4gYmxvY2suY2hhckF0KDApLnRvVXBwZXJDYXNlKCkgKyBibG9jay5zdWJzdHJpbmcoMSk7XG4gICAgICB9KS5qb2luKCcnKTtcbiAgICB9XG4gICAgY3JlYXRlQXR0cmlidXRlKGtleSxhdHRyaWJ1dGVzKSB7XG4gICAgICBpZihhdHRyaWJ1dGVzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICAvLyBodG1scGFyc2VyIOOBryB2YWx1ZT1cIlwiIOOCgiBkaXNhYmxlZCDjga7jgojjgYbjgarlgKTjga7jgarjgYTlsZ7mgKfjgoLnqbrphY3liJfjgafov5TjgZnjgIJcbiAgICAgICAgcmV0dXJuIGtleSA9PT0gJ3ZhbHVlJyA/IFwiJ3ZhbHVlJzonJ1wiIDogYCcke2tleX0nOnRydWVgO1xuICAgICAgfVxuICAgICAga2V5PShrZXk9PVwiY2xhc3NcIik/XCJjbGFzc05hbWVcIjprZXk7XG4gICAgICByZXR1cm4oYCcke2tleX0nOiR7YXR0cmlidXRlcy5qb2luKCcrJyl9YCk7XG4gICAgfVxuICAgIGNyZWF0ZUF0dHJpYnV0ZV90ZXh0KGtleSwgYXR0cmlidXRlLHN0YXRlKSB7XG4gICAgICBpZihrZXk9PVwic3R5bGVcIil7XG4gICAgICAgICByZXR1cm4oYCR7dGhpcy5jc3NUb0pzb24oYXR0cmlidXRlLmRhdGEpfWApO1xuICAgICAgfWVsc2UgcmV0dXJuKGAnJHthdHRyaWJ1dGUuZGF0YS5yZXBsYWNlKC9cXCcvZywgJ1xcXFxcXCcnKX0nYCk7XG4gICAgfVxuICAgIGNyZWF0ZUF0dHJpYnV0ZV9zY3JpcHQoa2V5LCBhdHRyaWJ1dGUsc3RhdGUpIHtcbiAgICAgIHJldHVybihgJHthdHRyaWJ1dGUuZGF0YX1gKTtcbiAgICB9XG5cblxuICAgIG5leHR0eXBlKF9zcmMpe1xuICAgICAgICAgICAgaWYoX3NyYy5uZXh0U2libGluZz09bnVsbCkgcmV0dXJuIGZhbHNlO1xuICAgICAgICAgICAgaWYoX3NyYy5uZXh0U2libGluZy50eXBlIT1cImNvbW1lbnRcIikgcmV0dXJuIHRydWVcbiAgICAgICAgICAgIHJldHVybiB0aGlzLm5leHR0eXBlKF9zcmMubmV4dFNpYmxpbmcpO1xuICAgIH1cblxuICAgIGNyZWF0ZVRhZ0VsZW1lbnRfb3BlbihzcmMsIGF0dHJpYnV0ZXMsIGlzQ29udGFpbmVyLHN0YXRlKSB7XG4gICAgICAvL3RhZ+OBi3dlYmNvbXBvbmVudOOBi+WIpOaWreOBmeOCi1xuICAgICAgLy8gSnVkZ2Ugd2hldGhlciBpdCBpcyB0YWcgb3Igd2ViY29tcG9uZW50XG4gICAgICAvL+OCv+OCsOWQjeOBq+ODj+OCpOODleODs+OBjOWQq+OBvuOCjOOBpuOBhOOBn+OCiXdlYmNvbXBvbmVudFxuICAgICAgLy8gd2ViY29tcG9uZW50IGlmIHRoZSB0YWcgbmFtZSBjb250YWlucyBhICctJ1xuICAgICAgLy/jgr/jgrDlkI3jga4x5paH5a2X55uu44GM5aSn5paH5a2X44Gq44KJd2ViY29tcG9uZW50XG4gICAgICAvL2VsZW1lbnROYW1lc+OBq+eZu+mMsuOBleOCjOOBpuOBhOOBn+OCiXdlYmNvbXBvbmVudFxuICAgICAgLy8gd2ViY29tcG9uZW50IGlmIHJlZ2lzdGVyZWQgaW4gZWxlbWVudE5hbWVzXG4gICAgICB2YXIgdGFnTmFtZT0gKCB+c3JjLm5hbWUuaW5kZXhPZignLScpIHx8IHNyYy5uYW1lLmNoYXJBdCgwKT09c3JjLm5hbWUuY2hhckF0KDApLnRvVXBwZXJDYXNlKCkgfHwgdGhpcy5lbGVtZW50TmFtZXMuaW5kZXhPZihzcmMubmFtZS50b0xvd2VyQ2FzZSgpKSA+PSAwKT8gdGhpcy50b1VwcGVyRmlyc3RMZXR0ZXIoc3JjLm5hbWUpOmAnJHtzcmMubmFtZX0nYDtcbiAgICAgIHJldHVybihgJHtBcnJheShzdGF0ZS5kZXB0aCkuam9pbignXFx0Jyl9UmVhY3QuY3JlYXRlRWxlbWVudCgke3RhZ05hbWV9LCR7YXR0cmlidXRlcz8neycrYXR0cmlidXRlcysnfSc6J251bGwnfSR7aXNDb250YWluZXI/JywnOih0aGlzLm5leHR0eXBlKHNyYykpPycpLCc6JyknfWApO1xuICAgIH1cbiAgICBjcmVhdGVUYWdFbGVtZW50X2Nsb3NlKHNyYyxzdGF0ZSkge1xuICAgICAgcmV0dXJuKGAke0FycmF5KHN0YXRlLmRlcHRoKS5qb2luKCdcXHQnKX0pJHsodGhpcy5uZXh0dHlwZShzcmMpKT8nLCc6Jyd9YCk7XG4gICAgfVxuICAgIGNyZWF0ZVRleHRFbGVtZW50KHNyYyxzdGF0ZSkge1xuICAgICAgcmV0dXJuKGAke0FycmF5KHN0YXRlLmRlcHRoKS5qb2luKCdcXHQnKX0nJHtzcmMuZGF0YS5yZXBsYWNlKC9bXFxuXFxyXS9nLFwiXCIpLnJlcGxhY2UoL1xcJy9nLFwiXFxcXFxcJ1wiKX0nJHsoc3RhdGUubm9kZXMubGVuZ3RoPnN0YXRlLm5vZGVzLnBvcyk/JywnOicnfWApO1xuICAgIH1cbiAgICBjcmVhdGVDb21tZW50RWxlbWVudChzcmMsc3RhdGUpIHtcbiAgICAgIHJldHVybihgJHtBcnJheShzdGF0ZS5kZXB0aCkuam9pbignXFx0Jyl9LyogJHtzcmMuZGF0YS5yZXBsYWNlKC9cXG4vZyxcIlwiKS5yZXBsYWNlKC9cXCcvZyxcIlxcXFxcXCdcIil9ICovYCk7XG4gICAgfVxuICAgIGNyZWF0ZVNjcmlwdEVsZW1lbnRfb3BlbihzcmMsIGlzQ29udGFpbmVyLHN0YXRlKSB7XG5cblxuICAgICAgaWYgKHNyYy5uYW1lID09ICdtYXAnKSB7XG4gICAgICAgIHJldHVybihgJHtBcnJheShzdGF0ZS5kZXB0aCkuam9pbignXFx0Jyl9KCR7c3JjLmRhdGF9KS5tYXAoZnVuY3Rpb24oZWxlbWVudCwgaW5kZXgsIGFycmF5KSB7IHJldHVybiBbIGApO1xuICAgICAgfVxuICAgICAgaWYgKHNyYy5uYW1lID09ICdpZicpIHtcbiAgICAgICAgcmV0dXJuKGAke0FycmF5KHN0YXRlLmRlcHRoKS5qb2luKCdcXHQnKX0oICR7c3JjLmRhdGF9KT9bIGApO1xuICAgICAgfVxuICAgICAgaWYgKHNyYy5uYW1lID09ICdlYWNoJykge1xuICAgICAgICByZXR1cm4oYCR7QXJyYXkoc3RhdGUuZGVwdGgpLmpvaW4oJ1xcdCcpfWVhY2goICR7c3JjLmRhdGF9KXsgYCk7XG4gICAgICB9XG4gICAgICByZXR1cm4oYCR7QXJyYXkoc3RhdGUuZGVwdGgpLmpvaW4oJ1xcdCcpfSR7c3JjLmRhdGF9JHsoc3RhdGUubm9kZXMubGVuZ3RoPnN0YXRlLm5vZGVzLnBvcyk/JywnOicnfWApO1xuICAgIH1cbiAgICBjcmVhdGVTY3JpcHRFbGVtZW50X2Nsb3NlKHNyYyxzdGF0ZSkge1xuXG4gICAgICBpZiAoc3JjLm5hbWUgPT0gJ21hcCcpIHtcbiAgICAgICAgcmV0dXJuKGAke0FycmF5KHN0YXRlLmRlcHRoKS5qb2luKCdcXHQnKX1dfSksYCk7XG4gICAgICB9XG4gICAgICBpZiAoc3JjLm5hbWUgPT0gJ2lmJykge1xuICAgICAgICByZXR1cm4oYCR7QXJyYXkoc3RhdGUuZGVwdGgpLmpvaW4oJ1xcdCcpfV06W10sYCk7XG4gICAgICB9XG5cbiAgICAgIHJldHVybihgJHtBcnJheShzdGF0ZS5kZXB0aCkuam9pbignXFx0Jyl9fSk7YCk7XG4gICAgfVxuICAgIGdldFJlc3VsdChhcmcpIHtcbiAgICAgIC8vd2luZG9344Kq44OW44K444Kn44Kv44OI44Gr44Oh44K944OD44OJ44KS6L+95Yqg44GZ44KL44Kz44O844OJ44KS55Sf5oiQXG4gICAgICAvL0dlbmVyYXRlIGNvZGUgdG8gYWRkIGEgbWV0aG9kIHRvIHRoZSB3aW5kb3cgb2JqZWN0XG4gICAgICByZXR1cm4oYFxuY2xhc3MgJHt0aGlzLnRvVXBwZXJGaXJzdExldHRlcihhcmcuZWxlbWVudE5hbWUpfSBleHRlbmRzIFJlYWN0LkNvbXBvbmVudHtcbiAgcmVuZGVyKCl7XG4gICAgcmV0dXJuICR7dGhpcy5nZXROb2RlcygpLnRyaW0oKX1cbiAgfVxuJHthcmcuc2NyaXB0PycnK2FyZy5zY3JpcHQuZGF0YTonJ31cbn07YCk7XG4gICAgfVxuICB9XG4iLCIvKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKipcbkNvcHlyaWdodCAyMDE2IC0gMjAxN1xuKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKiovXG4vKiB2MS4wLjAgKi9cblxuaW1wb3J0IEJ1aWxkZXIgZnJvbSAnLi9CdWlsZGVyLmJhYmVsLmpzJ1xuXG4gIGV4cG9ydCBkZWZhdWx0IGNsYXNzIFJlYWN0Um9vdENvbXBvbmVudEJ1aWxkZXIgZXh0ZW5kcyBCdWlsZGVye1xuICAgIC8qKuOCs+ODs+OCueODiOODqeOCr+OCv1xuICAgICDkvovvvJpcbiAgICAgIG5ldyBSZWFjdFJvb3RQYXJzZXIoeyBidWlsZGVyOiBSZWFjdENvbXBvbmVudEJ1aWxkZXIgfSk7XG5cbiAgICoqL1xuICAgY29uc3RydWN0b3Iob3B0aW9ucykge1xuICAgICBzdXBlcihvcHRpb25zKTtcbiAgICAgdmFyIHNlbGYgPSB0aGlzO1xuICAgICB0aGlzLmJ1aWxkZXIgPW9wdGlvbnMuYnVpbGRlcjsvL3dlYkNvbXBvbmVudOOBrmJ1aWxk44Gr5Yip55So44GZ44KL44OT44Or44OA44O844KS5a6a576p44GX44G+44GZ44CCXG4gICAgIHRoaXMuZWxlbWVudE5hbWVzID1bXTtcbiAgICAgdGhpcy5lbGVtZW50cyA9e307XG4gICAgIHRoaXMuY29tcG9uZW50cyA9e307XG4gICB9XG5cbiAgIC8qKlxuICAgICAgYmVmb3JlQ29tcGlsZVxuICAgICAg5ZCEQnVpbGRlcuOCkuWRvOOBs+WHuuOBmeWJjeOBqzHlm57jgaDjgZHlrp/ooYzjgZXjgozjgb7jgZnjgIJcbiAgICAgIOOBk+OBruOCv+OCpOODn+ODs+OCsOOBp2h0bWzlhoXjga53ZWJDb21wb25lbnTlrprnvqnjgpLlj5blvpfjgZfjgabliKnnlKjlj6/og73jgarlvaLlvI/jgavlpInmj5vjgZfjgb7jgZnjgIJcbiAgICoqL1xuICAgYmVmb3JlQ29tcGlsZShzcmMpe1xuICAgICB2YXIgY3VzdG9tRWxlbWVudHMgPSBzcmMuZ2V0RWxlbWVudHNCeVRhZ05hbWUoXCJib2R5XCIpO1xuICAgICBjdXN0b21FbGVtZW50cy5mb3JFYWNoKGZ1bmN0aW9uKGN1c3RvbUVsZW1lbnQpe1xuICAgICAgIHZhciBlbGVtZW50TmFtZSA9IFwiYXBwXCI7XG4gICAgICAgdGhpcy5lbGVtZW50TmFtZXMucHVzaChlbGVtZW50TmFtZSk7XG4gICAgICAgdGhpcy5lbGVtZW50c1tlbGVtZW50TmFtZV0gPVxuICAgICAgICAge1xuICAgICAgICAgICB0ZW1wbGF0ZTpjdXN0b21FbGVtZW50P2N1c3RvbUVsZW1lbnQuY2xvbmVFbGVtZW50KCkuY2hpbGRyZW46W10sXG4gICAgICAgICAgIHNjcmlwdDpbXVxuICAgICAgICAgfTtcbiAgICAgICAvL2JvZHnphY3kuIvjga7liYrpmaRcbiAgICAgICBjdXN0b21FbGVtZW50LnJlbW92ZUNoaWxkQWxsKCk7XG4gICAgICAgLy9ib2R56YWN5LiL44Gr6L+95YqgXG4gICAgICAgdmFyIG5ld0VsZW1lbnQgPSBjdXN0b21FbGVtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgIG5ld0VsZW1lbnQuYXR0cmlidXRlcyA9IHsnaWQnOlt7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgXCJkYXRhXCI6IFwiYXBwXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgIH1dfTtcbiAgICAgICBjdXN0b21FbGVtZW50LmFwcGVuZENoaWxkKG5ld0VsZW1lbnQpO1xuXG4gICAgIH0sdGhpcyk7XG4gICB9XG5cbiAgIC8qKlxuICAgICAgYnVpbGRcbiAgICAgIHdlYkNvbXBvbmVudOOCkmJ1aWxk44GX44G+44GZ44CCXG4gICAgICDjgrPjg7Pjgrnjg4jjg6njgq/jgr/jgafmjIflrprjgZfjgZ9CdWlsZGVy44KS5a6f6KGM44GX44G+44GZ44CCXG5cbiAgICoqL1xuICAgYnVpbGQoKXtcbiAgICAgLy9jb25zb2xlLmxvZyhcImJ1aWxkOiBcIix0aGlzLmVsZW1lbnRzKTtcbiAgICAgZm9yICh2YXIgZWxlbWVudE5hbWUgaW4gdGhpcy5lbGVtZW50cykge1xuICAgICAgIC8vY29uc29sZS5sb2coXCJidWlsZCBlbGVtZW50OiBcIiAsIGVsZW1lbnROYW1lLCB0aGlzLmVsZW1lbnRzW2VsZW1lbnROYW1lXSk7XG5cbiAgICAgICB2YXIgcmVhY3RDb21wb25lbnRCdWlsZGVyID0gbmV3IHRoaXMuYnVpbGRlcih7ZWxlbWVudHM6dGhpcy5lbGVtZW50cyxlbGVtZW50TmFtZXM6dGhpcy5lbGVtZW50TmFtZXN9KTtcbiAgICAgICB2YXIgX2NvbXBpbGVyID0gbmV3IENvbXBpbGVyKFtyZWFjdENvbXBvbmVudEJ1aWxkZXJdLHt9KTtcbiAgICAgICB2YXIgY29tcGlsZURhdGEgPV9jb21waWxlci5jb21waWxlKHRoaXMuZWxlbWVudHNbZWxlbWVudE5hbWVdLnRlbXBsYXRlWzBdKTtcbiAgICAgICB0aGlzLmNvbXBvbmVudHNbZWxlbWVudE5hbWVdPXJlYWN0Q29tcG9uZW50QnVpbGRlci5nZXRSZXN1bHQoeydlbGVtZW50TmFtZSc6ZWxlbWVudE5hbWUsJ3NjcmlwdCc6dGhpcy5lbGVtZW50c1tlbGVtZW50TmFtZV0uc2NyaXB0WzBdfSk7XG4gICAgICAgLy8gY29uc29sZS5sb2coXCJ0aGlzLmNvbXBvbmVudHNbZWxlbWVudE5hbWVdOlwiK3RoaXMuY29tcG9uZW50c1tlbGVtZW50TmFtZV0pO1xuICAgICB9O1xuICAgfVxuICAgLyoqXG4gICAgICBnZXRSZXN1bHRcbiAgICAgIOeUn+aIkOe1kOaenOi/lOWNtOODoeOCveODg+ODiVxuICAgICoqL1xuICAgZ2V0UmVzdWx0KGFyZykge1xuICAgICB2YXIgcmVzdWx0ID0gW107XG4gICAgIGZvciAodmFyIGVsZW1lbnROYW1lIGluIHRoaXMuY29tcG9uZW50cykge1xuICAgICAgIHJlc3VsdC5wdXNoKHRoaXMuY29tcG9uZW50c1tlbGVtZW50TmFtZV0pO1xuICAgICB9XG4gICAgIHJldHVybiByZXN1bHQuam9pbignXFx0Jyk7XG4gICB9XG4gfVxuIiwiLyoqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqXG5Db3B5cmlnaHQgMjAxNiAtIDIwMTZcbioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqL1xuLyogdjEuMC4wICovXG5cbmltcG9ydCBCdWlsZGVyIGZyb20gJy4vQnVpbGRlci5iYWJlbC5qcydcblxuICBleHBvcnQgZGVmYXVsdCBjbGFzcyBXZWJDb21wb25lbnRQYXJzZXIgZXh0ZW5kcyBCdWlsZGVye1xuICAgIC8qKuOCs+ODs+OCueODiOODqeOCr+OCv1xuICAgICAg5L6L77yaXG4gICAgICAgbmV3IFdlYkNvbXBvbmVudFBhcnNlcih7IGJ1aWxkZXI6IFJlYWN0Q29tcG9uZW50QnVpbGRlciB9KTtcblxuICAgICoqL1xuICAgIGNvbnN0cnVjdG9yKG9wdGlvbnMpIHtcbiAgICAgIHN1cGVyKG9wdGlvbnMpO1xuICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuICAgICAgdGhpcy5idWlsZGVyID1vcHRpb25zLmJ1aWxkZXI7Ly93ZWJDb21wb25lbnTjga5idWlsZOOBq+WIqeeUqOOBmeOCi+ODk+ODq+ODgOODvOOCkuWumue+qeOBl+OBvuOBmeOAglxuICAgICAgdGhpcy5lbGVtZW50TmFtZXMgPVtdO1xuICAgICAgdGhpcy5lbGVtZW50cyA9e307XG4gICAgICB0aGlzLmNvbXBvbmVudHMgPXt9O1xuICAgIH1cblxuICAgIC8qKlxuICAgICAgIGJlZm9yZUNvbXBpbGVcbiAgICAgICDlkIRCdWlsZGVy44KS5ZG844Gz5Ye644GZ5YmN44GrMeWbnuOBoOOBkeWun+ihjOOBleOCjOOBvuOBmeOAglxuICAgICAgIOOBk+OBruOCv+OCpOODn+ODs+OCsOOBp2h0bWzlhoXjga53ZWJDb21wb25lbnTlrprnvqnjgpLlj5blvpfjgZfjgabliKnnlKjlj6/og73jgarlvaLlvI/jgavlpInmj5vjgZfjgb7jgZnjgIJcbiAgICAqKi9cbiAgICBiZWZvcmVDb21waWxlKHNyYyl7XG4gICAgICB2YXIgY3VzdG9tRWxlbWVudHMgPSBzcmMuZ2V0RWxlbWVudHNCeVRhZ05hbWUoXCJlbGVtZW50XCIpO1xuICAgICAgY3VzdG9tRWxlbWVudHMuZm9yRWFjaChmdW5jdGlvbihjdXN0b21FbGVtZW50KXtcbiAgICAgICAgdmFyIHRlbXBsYXRlID0gY3VzdG9tRWxlbWVudC5nZXRFbGVtZW50c0J5VGFnTmFtZShcInRlbXBsYXRlXCIpO1xuICAgICAgICB2YXIgc2NyaXB0ID0gY3VzdG9tRWxlbWVudC5nZXRFbGVtZW50c0J5VGFnTmFtZShcInNjcmlwdFwiKTtcbiAgICAgICAgc2NyaXB0ID0gc2NyaXB0LmNvbmNhdChjdXN0b21FbGVtZW50LmdldEVsZW1lbnRzQnlUYWdOYW1lKFwieC1zY3JpcHRcIikpO1xuXG4gICAgICAgIHZhciBlbGVtZW50TmFtZSA9IGN1c3RvbUVsZW1lbnQuYXR0cmlidXRlcy5uYW1lWzBdLmRhdGEudG9Mb3dlckNhc2UoKTtcbiAgICAgICAgdGhpcy5lbGVtZW50TmFtZXMucHVzaChlbGVtZW50TmFtZSk7XG4gICAgICAgIHRoaXMuZWxlbWVudHNbZWxlbWVudE5hbWVdID1cbiAgICAgICAgICB7XG4gICAgICAgICAgICB0ZW1wbGF0ZTp0ZW1wbGF0ZVswXT90ZW1wbGF0ZVswXS5jbG9uZUVsZW1lbnQoKS5jaGlsZHJlbjpbXSxcbiAgICAgICAgICAgIHNjcmlwdDpzY3JpcHRbMF0/c2NyaXB0WzBdLmNsb25lRWxlbWVudCgpLmNoaWxkcmVuOltdXG4gICAgICAgICAgfTtcbiAgICAgICAgLy9jb25zb2xlLmxvZyhcImVsZW1lbnQ6IFwiICwgZWxlbWVudE5hbWUsIHRoaXMuZWxlbWVudHNbZWxlbWVudE5hbWVdKTtcbiAgICAgICAgLy9jb25zb2xlLmxvZyhcImVsZW1lbnQ6IFwiICwgZWxlbWVudE5hbWUsIHN0cmluZ2lmeSh0aGlzLmVsZW1lbnRzW2VsZW1lbnROYW1lXSkpO1xuICAgICAgICBjdXN0b21FbGVtZW50LnBhcmVudE5vZGUucmVtb3ZlQ2hpbGQoY3VzdG9tRWxlbWVudCk7XG5cbiAgICAgIH0sdGhpcyk7XG4gICAgfVxuXG5cbiAgICAvKipcbiAgICAgICBidWlsZFxuICAgICAgIHdlYkNvbXBvbmVudOOCkmJ1aWxk44GX44G+44GZ44CCXG4gICAgICAg44Kz44Oz44K544OI44Op44Kv44K/44Gn5oyH5a6a44GX44GfQnVpbGRlcuOCkuWun+ihjOOBl+OBvuOBmeOAglxuXG4gICAgKiovXG4gICAgYnVpbGQoKXtcbiAgICAgIC8vY29uc29sZS5sb2coXCJidWlsZDogXCIsdGhpcy5lbGVtZW50cyk7XG4gICAgICBmb3IgKHZhciBlbGVtZW50TmFtZSBpbiB0aGlzLmVsZW1lbnRzKSB7XG4gICAgICAgIC8vY29uc29sZS5sb2coXCJidWlsZCBlbGVtZW50OiBcIiAsIGVsZW1lbnROYW1lLCB0aGlzLmVsZW1lbnRzW2VsZW1lbnROYW1lXSk7XG5cbiAgICAgICAgdmFyIHJlYWN0Q29tcG9uZW50QnVpbGRlciA9IG5ldyB0aGlzLmJ1aWxkZXIoe2VsZW1lbnRzOnRoaXMuZWxlbWVudHMsZWxlbWVudE5hbWVzOnRoaXMuZWxlbWVudE5hbWVzfSk7XG4gICAgICAgIHZhciBfY29tcGlsZXIgPSBuZXcgQ29tcGlsZXIoW3JlYWN0Q29tcG9uZW50QnVpbGRlcl0se30pO1xuICAgICAgICB2YXIgY29tcGlsZURhdGEgPV9jb21waWxlci5jb21waWxlKHRoaXMuZWxlbWVudHNbZWxlbWVudE5hbWVdLnRlbXBsYXRlWzBdKTtcbiAgICAgICAgdGhpcy5jb21wb25lbnRzW2VsZW1lbnROYW1lXT1yZWFjdENvbXBvbmVudEJ1aWxkZXIuZ2V0UmVzdWx0KHsnZWxlbWVudE5hbWUnOmVsZW1lbnROYW1lLCdzY3JpcHQnOnRoaXMuZWxlbWVudHNbZWxlbWVudE5hbWVdLnNjcmlwdFswXX0pO1xuICAgICAgICAvL2NvbnNvbGUubG9nKFwidGhpcy5jb21wb25lbnRzW2VsZW1lbnROYW1lXTpcIit0aGlzLmNvbXBvbmVudHNbZWxlbWVudE5hbWVdKTtcbiAgICAgIH07XG4gICAgfVxuICAgIC8qKlxuICAgICAgIGdldFJlc3VsdFxuICAgICAgIOeUn+aIkOe1kOaenOi/lOWNtOODoeOCveODg+ODiVxuICAgICAqKi9cbiAgICBnZXRSZXN1bHQoYXJnKSB7XG4gICAgICB2YXIgcmVzdWx0ID0gW107XG4gICAgICBmb3IgKHZhciBlbGVtZW50TmFtZSBpbiB0aGlzLmNvbXBvbmVudHMpIHtcbiAgICAgICAgcmVzdWx0LnB1c2godGhpcy5jb21wb25lbnRzW2VsZW1lbnROYW1lXSk7XG4gICAgICB9XG4gICAgICByZXR1cm4gcmVzdWx0LmpvaW4oJ1xcdCcpO1xuICAgIH1cbiAgfVxuIiwiLyoqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqXG5Db3B5cmlnaHQgMjAxNiAtIDIwMTZcbioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqL1xuLyogdjEuMC4wICovXG5cbiAgZXhwb3J0IGRlZmF1bHQgY2xhc3MgQ29tcGlsZXIge1xuICAgIGNvbnN0cnVjdG9yKGJ1aWxkZXJzID0gW10sIG9wdGlvbnMpIHtcbiAgICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuICAgICAgICB0aGlzLl9idWlsZGVycyA9IGJ1aWxkZXJzO1xuICAgICAgICB0aGlzLl9vcHRpb25zID0gb3B0aW9ucztcbiAgICAgIH1cbiAgICAgIC8vKipQdWJsaWMqKi8vXG4gICAgY3JlYXRlQXR0cmlidXRlKGF0dHJpYnV0ZXMsX2J1aWxkZXIpIHtcbiAgICAgIHZhciByZXQgPSBbXTtcbiAgICAgIE9iamVjdC5rZXlzKGF0dHJpYnV0ZXMpLmZvckVhY2goZnVuY3Rpb24oYXR0cmtleSkge1xuICAgICAgICAvL2lmKGF0dHJpYnV0ZXNbYXR0cmtleV0ubGVuZ3RoPT0wKXtcbiAgICAgICAgLy8gIG5vZGUucHVzaChfYnVpbGRlci5jcmVhdGVBdHRyaWJ1dGVfa2V5b25seShhdHRya2V5KSk7XG4gICAgICAgIC8vfSBlbHNlXG4gICAgICAgIHZhciBub2RlID0gW107XG4gICAgICAgIGF0dHJpYnV0ZXNbYXR0cmtleV0uZm9yRWFjaChmdW5jdGlvbihhdHRyaWJ1dGUpIHtcbiAgICAgICAgICBpZihhdHRyaWJ1dGUudHlwZSA9PSAnc2NyaXB0Jykge1xuICAgICAgICAgICAgICBub2RlLnB1c2goX2J1aWxkZXIuY3JlYXRlQXR0cmlidXRlX3NjcmlwdChhdHRya2V5LCBhdHRyaWJ1dGUpKTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICBub2RlLnB1c2goX2J1aWxkZXIuY3JlYXRlQXR0cmlidXRlX3RleHQoYXR0cmtleSwgYXR0cmlidXRlKSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LCB0aGlzKTtcbiAgICAgICAgcmV0LnB1c2goX2J1aWxkZXIuY3JlYXRlQXR0cmlidXRlKGF0dHJrZXksbm9kZSkpO1xuICAgICAgfSwgdGhpcyk7XG4gICAgICByZXR1cm4gcmV0LmpvaW4oX2J1aWxkZXIuYXR0cmlidXRlRGVsaW1pdGVyP19idWlsZGVyLmF0dHJpYnV0ZURlbGltaXRlcjonICcpO1xuICAgIH1cblxuICAgIGNyZWF0ZVRhZ0VsZW1lbnQoc3JjLHN0YXRlKSB7XG4gICAgICAvL3NyY+OBruWKoOW3peOCkuihjOOBhlxuICAgICAgdGhpcy5fYnVpbGRlcnMuZm9yRWFjaChmdW5jdGlvbihfYnVpbGRlcikge1xuICAgICAgICBfYnVpbGRlci5iZWZvcmVDcmVhdGVUYWdFbGVtZW50KHNyYywgc3JjLmNoaWxkcmVuP3RydWU6ZmFsc2UpO1xuICAgICAgICBpZihzcmMuYXR0cmlidXRlcylfYnVpbGRlci5iZWZvcmVDcmVhdGVBdHRyaWJ1dGUoc3JjLmF0dHJpYnV0ZXMpO1xuICAgICAgfSwgdGhpcyk7XG5cbiAgICAgIGlmIChzcmMuY2hpbGRyZW4gJiYgc3JjLmNoaWxkcmVuLmxlbmd0aD4wKSB7Ly9UaGlzIGlzIGEgY29udGFpbmVyIGVsZW1lbnRcbiAgICAgICAgdGhpcy5fYnVpbGRlcnMuZm9yRWFjaChmdW5jdGlvbihfYnVpbGRlcikge1xuICAgICAgICAgIHZhciBhdHRyaWJ1dGVzID0gc3JjLmF0dHJpYnV0ZXM/JyAnK3RoaXMuY3JlYXRlQXR0cmlidXRlKHNyYy5hdHRyaWJ1dGVzLF9idWlsZGVyKTonJztcbiAgICAgICAgICBfYnVpbGRlci5hZGROb2RlKF9idWlsZGVyLmNyZWF0ZVRhZ0VsZW1lbnRfb3BlbihzcmMsIGF0dHJpYnV0ZXMsIHRydWUsc3RhdGUpKTtcbiAgICAgICAgfSwgdGhpcyk7XG5cbiAgICAgICAgZm9yKHZhciBpPTAsbGVuZ3RoPXNyYy5jaGlsZHJlbi5sZW5ndGg7aTxsZW5ndGg7aSsrKXtcbiAgICAgICAgICB2YXIgX3NyYyA9IHNyYy5jaGlsZHJlbltpXTtcbiAgICAgICAgICB0aGlzLmNyZWF0ZU5vZGVzKF9zcmMse25vZGVzOntsZW5ndGg6bGVuZ3RoLHBvczppKzF9LGRlcHRoOnN0YXRlLmRlcHRofSk7XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLl9idWlsZGVycy5mb3JFYWNoKGZ1bmN0aW9uKF9idWlsZGVyKSB7XG4gICAgICAgICAgX2J1aWxkZXIuYWRkTm9kZShfYnVpbGRlci5jcmVhdGVUYWdFbGVtZW50X2Nsb3NlKHNyYyxzdGF0ZSkpO1xuICAgICAgICB9LCB0aGlzKTtcblxuICAgICAgfSBlbHNlIHsvL1RoaXMgaXMgbm90IGEgY29udGFpbmVyIGVsZW1lbnRcbiAgICAgICAgdGhpcy5fYnVpbGRlcnMuZm9yRWFjaChmdW5jdGlvbihfYnVpbGRlcikge1xuICAgICAgICAgIHZhciBhdHRyaWJ1dGVzID0gc3JjLmF0dHJpYnV0ZXM/JyAnK3RoaXMuY3JlYXRlQXR0cmlidXRlKHNyYy5hdHRyaWJ1dGVzLF9idWlsZGVyKTonJztcbiAgICAgICAgICBfYnVpbGRlci5hZGROb2RlKF9idWlsZGVyLmNyZWF0ZVRhZ0VsZW1lbnRfb3BlbihzcmMsIGF0dHJpYnV0ZXMsIGZhbHNlLHN0YXRlKSk7XG4gICAgICAgIH0sIHRoaXMpO1xuICAgICAgfVxuICAgIH1cblxuICAgIGNyZWF0ZVNjcmlwdEVsZW1lbnQoc3JjLHN0YXRlKSB7XG4gICAgICAvL3NyY+OBruWKoOW3peOCkuihjOOBhlxuICAgICAgdGhpcy5fYnVpbGRlcnMuZm9yRWFjaChmdW5jdGlvbihfYnVpbGRlcikge1xuICAgICAgICBfYnVpbGRlci5iZWZvcmVDcmVhdGVTY3JpcHRFbGVtZW50KHNyYywgc3JjLmNoaWxkcmVuP3RydWU6ZmFsc2Usc3RhdGUpO1xuICAgICAgfSwgdGhpcyk7XG5cbiAgICAgIGlmIChzcmMuY2hpbGRyZW4gJiYgc3JjLmNoaWxkcmVuLmxlbmd0aD4wKSB7Ly9UaGlzIGlzIGEgY29udGFpbmVyIGVsZW1lbnRcbiAgICAgICAgdGhpcy5fYnVpbGRlcnMuZm9yRWFjaChmdW5jdGlvbihfYnVpbGRlcikge1xuICAgICAgICAgIF9idWlsZGVyLmFkZE5vZGUoX2J1aWxkZXIuY3JlYXRlU2NyaXB0RWxlbWVudF9vcGVuKHNyYywgdHJ1ZSxzdGF0ZSkpO1xuICAgICAgICB9LCB0aGlzKTtcblxuICAgICAgICBmb3IodmFyIGk9MCxsZW5ndGg9c3JjLmNoaWxkcmVuLmxlbmd0aDtpPGxlbmd0aDtpKyspe1xuICAgICAgICAgIHZhciBfc3JjID0gc3JjLmNoaWxkcmVuW2ldO1xuICAgICAgICAgIHRoaXMuY3JlYXRlTm9kZXMoX3NyYyx7bm9kZXM6e2xlbmd0aDpsZW5ndGgscG9zOmkrMX0sZGVwdGg6c3RhdGUuZGVwdGh9KTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMuX2J1aWxkZXJzLmZvckVhY2goZnVuY3Rpb24oX2J1aWxkZXIpIHtcbiAgICAgICAgICBfYnVpbGRlci5hZGROb2RlKF9idWlsZGVyLmNyZWF0ZVNjcmlwdEVsZW1lbnRfY2xvc2Uoc3JjLHN0YXRlKSk7XG4gICAgICAgIH0sIHRoaXMpO1xuICAgICAgfSBlbHNlIHsvL1RoaXMgaXMgbm90IGEgY29udGFpbmVyIGVsZW1lbnRcbiAgICAgICAgdGhpcy5fYnVpbGRlcnMuZm9yRWFjaChmdW5jdGlvbihfYnVpbGRlcikge1xuICAgICAgICAgIF9idWlsZGVyLmFkZE5vZGUoX2J1aWxkZXIuY3JlYXRlU2NyaXB0RWxlbWVudF9vcGVuKHNyYywgZmFsc2Usc3RhdGUpKTtcbiAgICAgICAgfSwgdGhpcyk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgY3JlYXRlTm9kZXMoc3JjLHN0YXRlKSB7XG4gICAgICBzdGF0ZS5kZXB0aCsrO1xuICAgICAgLy9zcmPjga7liqDlt6XjgpLooYzjgYZcbiAgICAgIHRoaXMuX2J1aWxkZXJzLmZvckVhY2goZnVuY3Rpb24oX2J1aWxkZXIpIHtcbiAgICAgICAgX2J1aWxkZXIuYmVmb3JlQ3JlYXRlTm9kZXMoc3JjLHN0YXRlKTtcbiAgICAgIH0sIHRoaXMpO1xuXG4gICAgICBpZiAoc3JjLnR5cGUgPT0gJ3RhZycpIHRoaXMuY3JlYXRlVGFnRWxlbWVudChzcmMsc3RhdGUpO1xuICAgICAgaWYgKHNyYy50eXBlID09ICd0ZXh0JylcbiAgICAgICAgdGhpcy5fYnVpbGRlcnMuZm9yRWFjaChmdW5jdGlvbihfYnVpbGRlcikge1xuICAgICAgICAgIF9idWlsZGVyLmFkZE5vZGUoX2J1aWxkZXIuY3JlYXRlVGV4dEVsZW1lbnQoc3JjLHN0YXRlKSk7XG4gICAgICAgIH0sIHRoaXMpO1xuICAgICAgaWYgKHNyYy50eXBlID09ICdzY3JpcHQnKXRoaXMuY3JlYXRlU2NyaXB0RWxlbWVudChzcmMsc3RhdGUpO1xuICAgICAgaWYgKHNyYy50eXBlID09ICdjb21tZW50JylcbiAgICAgICAgdGhpcy5fYnVpbGRlcnMuZm9yRWFjaChmdW5jdGlvbihfYnVpbGRlcikge1xuICAgICAgICAgIF9idWlsZGVyLmFkZE5vZGUoX2J1aWxkZXIuY3JlYXRlQ29tbWVudEVsZW1lbnQoc3JjLHN0YXRlKSk7XG4gICAgICAgIH0sIHRoaXMpO1xuICAgICAgc3RhdGUuZGVwdGgtLTtcbiAgICAgIHJldHVybiBzdGF0ZTtcbiAgICB9XG5cbiAgICBjb21waWxlKHNyYykge1xuICAgICAgLy9zcmPjga7liqDlt6XjgpLooYzjgYZcbiAgICAgIHRoaXMuX2J1aWxkZXJzLmZvckVhY2goZnVuY3Rpb24oX2J1aWxkZXIpIHtcbiAgICAgICAgX2J1aWxkZXIuYWRkTm9kZShfYnVpbGRlci5iZWZvcmVDb21waWxlKHNyYykpO1xuICAgICAgfSwgdGhpcyk7XG5cbiAgICAgIHZhciBzdGF0ZSA9IHtub2Rlczp7bGVuZ3RoOjEscG9zOjF9LGRlcHRoOjB9O1xuICAgICAgaWYoc3JjIGluc3RhbmNlb2YgQXJyYXkpe1xuICAgICAgICBzcmMuZm9yRWFjaChmdW5jdGlvbihzcmMpIHtcbiAgICAgICAgICByZXR1cm4gdGhpcy5jcmVhdGVOb2RlcyhzcmMsc3RhdGUpO1xuICAgICAgICB9LCB0aGlzKTtcbiAgICAgIH1lbHNle1xuICAgICAgICByZXR1cm4gdGhpcy5jcmVhdGVOb2RlcyhzcmMsc3RhdGUpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuIiwiLy8gVGhlIG1vZHVsZSBjYWNoZVxuY29uc3QgX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fID0ge307XG5cbi8vIFRoZSByZXF1aXJlIGZ1bmN0aW9uXG5mdW5jdGlvbiBfX3dlYnBhY2tfcmVxdWlyZV9fKG1vZHVsZUlkKSB7XG5cdC8vIENoZWNrIGlmIG1vZHVsZSBpcyBpbiBjYWNoZVxuXHRjb25zdCBjYWNoZWRNb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdO1xuXHRpZiAoY2FjaGVkTW9kdWxlICE9PSB1bmRlZmluZWQpIHtcblx0XHRyZXR1cm4gY2FjaGVkTW9kdWxlLmV4cG9ydHM7XG5cdH1cblx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcblx0Y29uc3QgbW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXSA9IHtcblx0XHQvLyBubyBtb2R1bGUuaWQgbmVlZGVkXG5cdFx0Ly8gbm8gbW9kdWxlLmxvYWRlZCBuZWVkZWRcblx0XHRleHBvcnRzOiB7fVxuXHR9O1xuXG5cdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuXHRpZiAoIShtb2R1bGVJZCBpbiBfX3dlYnBhY2tfbW9kdWxlc19fKSkge1xuXHRcdGRlbGV0ZSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdO1xuXHRcdGNvbnN0IGUgPSBuZXcgRXJyb3IoXCJDYW5ub3QgZmluZCBtb2R1bGUgJ1wiICsgbW9kdWxlSWQgKyBcIidcIik7XG5cdFx0ZS5jb2RlID0gJ01PRFVMRV9OT1RfRk9VTkQnO1xuXHRcdHRocm93IGU7XG5cdH1cblx0X193ZWJwYWNrX21vZHVsZXNfX1ttb2R1bGVJZF0uY2FsbChtb2R1bGUuZXhwb3J0cywgbW9kdWxlLCBtb2R1bGUuZXhwb3J0cywgX193ZWJwYWNrX3JlcXVpcmVfXyk7XG5cblx0Ly8gUmV0dXJuIHRoZSBleHBvcnRzIG9mIHRoZSBtb2R1bGVcblx0cmV0dXJuIG1vZHVsZS5leHBvcnRzO1xufVxuXG4iLCIvLyBnZXREZWZhdWx0RXhwb3J0IGZ1bmN0aW9uIGZvciBjb21wYXRpYmlsaXR5IHdpdGggbm9uLWhhcm1vbnkgbW9kdWxlc1xuX193ZWJwYWNrX3JlcXVpcmVfXy5uID0gKG1vZHVsZSkgPT4ge1xuXHRjb25zdCBnZXR0ZXIgPSBtb2R1bGUgJiYgbW9kdWxlLl9fZXNNb2R1bGUgP1xuXHRcdCgpID0+IChtb2R1bGVbJ2RlZmF1bHQnXSkgOlxuXHRcdCgpID0+IChtb2R1bGUpO1xuXHRfX3dlYnBhY2tfcmVxdWlyZV9fLmQoZ2V0dGVyLCB7IGE6IGdldHRlciB9KTtcblx0cmV0dXJuIGdldHRlcjtcbn07IiwiLy8gZGVmaW5lIGdldHRlci92YWx1ZSBmdW5jdGlvbnMgZm9yIGhhcm1vbnkgZXhwb3J0c1xuX193ZWJwYWNrX3JlcXVpcmVfXy5kID0gKGV4cG9ydHMsIGRlZmluaXRpb24pID0+IHtcblx0Zm9yKHZhciBrZXkgaW4gZGVmaW5pdGlvbikge1xuXHRcdGlmKF9fd2VicGFja19yZXF1aXJlX18ubyhkZWZpbml0aW9uLCBrZXkpICYmICFfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZXhwb3J0cywga2V5KSkge1xuXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIGtleSwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGRlZmluaXRpb25ba2V5XSB9KTtcblx0XHR9XG5cdH1cbn07IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5nID0gKGZ1bmN0aW9uKCkge1xuXHRpZiAodHlwZW9mIGdsb2JhbFRoaXMgPT09ICdvYmplY3QnKSByZXR1cm4gZ2xvYmFsVGhpcztcblx0dHJ5IHtcblx0XHRyZXR1cm4gdGhpcyB8fCBuZXcgRnVuY3Rpb24oJ3JldHVybiB0aGlzJykoKTtcblx0fSBjYXRjaCAoZSkge1xuXHRcdGlmICh0eXBlb2Ygd2luZG93ID09PSAnb2JqZWN0JykgcmV0dXJuIHdpbmRvdztcblx0fVxufSkoKTsiLCJfX3dlYnBhY2tfcmVxdWlyZV9fLm8gPSAob2JqLCBwcm9wKSA9PiAoT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKG9iaiwgcHJvcCkpOyIsIi8vIGRlZmluZSBfX2VzTW9kdWxlIG9uIGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uciA9IChleHBvcnRzKSA9PiB7XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0aWVzKGV4cG9ydHMsIHsgW1N5bWJvbC50b1N0cmluZ1RhZ106IHsgdmFsdWU6ICdNb2R1bGUnIH0sIF9fZXNNb2R1bGU6IHsgdmFsdWU6IHRydWUgfSB9KTtcbn07IiwiXG4vKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKipcbkNvcHlyaWdodCAyMDE2IC0gMjAxNlxuKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKiovXG4vKiB2MS4wLjAgKi9cblxuLy9odHRwOi8veXV0YXBvbi5oYXRlbmFibG9nLmNvbS9lbnRyeS8yMDE1LzAyLzA5LzA5MDAwMFxuXG5pbXBvcnQgQ1NTT00gZnJvbSAnY3Nzb20nXG5pbXBvcnQgQ29tcGlsZXIgZnJvbSAnLi9odG1sY29tcGlsZXIuYmFiZWwuanMnXG5pbXBvcnQgQnVpbGRlciBmcm9tICcuL0J1aWxkZXIuYmFiZWwuanMnXG5pbXBvcnQgRGVidWdCdWlsZGVyIGZyb20gJy4vRGVidWdCdWlsZGVyLmJhYmVsLmpzJ1xuaW1wb3J0IEh0bWxCdWlsZGVyIGZyb20gJy4vSHRtbEJ1aWxkZXIuYmFiZWwuanMnXG5pbXBvcnQgQ1NTQnVpbGRlciBmcm9tICcuL0NTU0J1aWxkZXIuYmFiZWwuanMnXG5pbXBvcnQgSW5jcmVtZW50YWxEb21CdWlsZGVyIGZyb20gJy4vSW5jcmVtZW50YWxEb21CdWlsZGVyLmJhYmVsLmpzJ1xuaW1wb3J0IFJlYWN0Q29tcG9uZW50QnVpbGRlciBmcm9tICcuL1JlYWN0Q29tcG9uZW50QnVpbGRlci5iYWJlbC5qcydcbmltcG9ydCBXZWJDb21wb25lbnRQYXJzZXIgZnJvbSAnLi9XZWJDb21wb25lbnRQYXJzZXIuYmFiZWwuanMnXG5pbXBvcnQgUmVhY3RSb290Q29tcG9uZW50QnVpbGRlciBmcm9tICcuL1JlYWN0Um9vdENvbXBvbmVudEJ1aWxkZXIuYmFiZWwuanMnXG5cblxuaWYgKHR5cGVvZiB3aW5kb3cgPT09ICd1bmRlZmluZWQnKSB7XG5nbG9iYWwuQ1NTT00gPSBDU1NPTTtcbmdsb2JhbC5CdWlsZGVyID0gQnVpbGRlcjtcbmdsb2JhbC5EZWJ1Z0J1aWxkZXIgPSBEZWJ1Z0J1aWxkZXI7XG5nbG9iYWwuSHRtbEJ1aWxkZXIgPSBIdG1sQnVpbGRlcjtcbmdsb2JhbC5DU1NCdWlsZGVyID0gQ1NTQnVpbGRlcjtcbmdsb2JhbC5Db21waWxlciA9IENvbXBpbGVyO1xuZ2xvYmFsLkluY3JlbWVudGFsRG9tQnVpbGRlciA9IEluY3JlbWVudGFsRG9tQnVpbGRlcjtcbmdsb2JhbC5SZWFjdENvbXBvbmVudEJ1aWxkZXIgPSBSZWFjdENvbXBvbmVudEJ1aWxkZXI7XG5nbG9iYWwuV2ViQ29tcG9uZW50UGFyc2VyID0gV2ViQ29tcG9uZW50UGFyc2VyO1xuZ2xvYmFsLlJlYWN0Um9vdENvbXBvbmVudEJ1aWxkZXIgPSBSZWFjdFJvb3RDb21wb25lbnRCdWlsZGVyO1xufWVsc2V7XG53aW5kb3cuQ1NTT00gPSBDU1NPTTtcbndpbmRvdy5CdWlsZGVyID0gQnVpbGRlcjtcbndpbmRvdy5EZWJ1Z0J1aWxkZXIgPSBEZWJ1Z0J1aWxkZXI7XG53aW5kb3cuSHRtbEJ1aWxkZXIgPSBIdG1sQnVpbGRlcjtcbndpbmRvdy5DU1NCdWlsZGVyID0gQ1NTQnVpbGRlcjtcbndpbmRvdy5Db21waWxlciA9IENvbXBpbGVyO1xud2luZG93LkluY3JlbWVudGFsRG9tQnVpbGRlciA9IEluY3JlbWVudGFsRG9tQnVpbGRlcjtcbndpbmRvdy5SZWFjdENvbXBvbmVudEJ1aWxkZXIgPSBSZWFjdENvbXBvbmVudEJ1aWxkZXI7XG53aW5kb3cuV2ViQ29tcG9uZW50UGFyc2VyID0gV2ViQ29tcG9uZW50UGFyc2VyO1xud2luZG93LlJlYWN0Um9vdENvbXBvbmVudEJ1aWxkZXIgPSBSZWFjdFJvb3RDb21wb25lbnRCdWlsZGVyO1xufVxuIl0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9