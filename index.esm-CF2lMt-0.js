import { r as $i, D as De, N as Ue, a as Oi } from "./index-DmE1NKRc.js";
var G = {}, U = {}, W = {}, st = {}, Se;
function Li() {
  if (Se) return st;
  Se = 1, Object.defineProperty(st, "__esModule", { value: !0 }), st.resolve = t, st.removeDotSegments = c, st.removeDotSegmentsOfPath = o;
  function t(a, n) {
    n = n || "";
    const d = n.indexOf("#");
    if (d > 0 && (n = n.substr(0, d)), !a.length) {
      if (n.indexOf(":") < 0)
        throw new Error(`Found invalid baseIRI '${n}' for value '${a}'`);
      return n;
    }
    if (a.startsWith("#"))
      return n + a;
    const f = n.indexOf("?");
    if (f > 0 && (n = n.substr(0, f)), a.startsWith("?"))
      return n + a;
    if (!n.length) {
      const p = a.indexOf(":");
      if (p < 0)
        throw new Error(`Found invalid relative IRI '${a}' for a missing baseIRI`);
      return o(a, p);
    }
    const F = a.indexOf(":");
    if (F >= 0) {
      const p = a.search(/[/?#]/);
      if (p < 0 || F < p)
        return o(a, F);
    }
    const i = n.indexOf(":");
    if (i < 0)
      throw new Error(`Found invalid baseIRI '${n}' for value '${a}'`);
    const u = n.substr(0, i + 1);
    if (a.indexOf("//") === 0)
      return u + o(a, -1);
    let r;
    if (n.indexOf("//", i) === i + 1) {
      if (r = n.indexOf("/", i + 3), r < 0)
        if (n.length > i + 3)
          n += "/", r = n.length - 1;
        else
          return u + o(a, -1);
    } else if (r = n.indexOf("/", i + 1), r < 0)
      return u + o(a, -1);
    if (a.indexOf("/") === 0)
      return n.substr(0, r) + c(a);
    let x = n.substr(r);
    const _ = x.lastIndexOf("/");
    return _ >= 0 && _ < x.length - 1 && (x = x.substr(0, _ + 1)), a = x + a, a = c(a), n.substr(0, r) + a;
  }
  function c(a) {
    const n = [];
    let d = 0;
    for (; d < a.length; )
      switch (a[d]) {
        case "/":
          if (a[d + 1] === ".")
            if (a[d + 2] === ".") {
              if (!s(a[d + 3])) {
                n.push([]), d++;
                break;
              }
              n.pop(), a[d + 3] !== "/" && n.push([]), d += 3;
            } else {
              if (!s(a[d + 2])) {
                n.push([]), d++;
                break;
              }
              a[d + 2] !== "/" && n.push([]), d += 2;
            }
          else
            n.push([]), d++;
          break;
        case "#":
        case "?":
          n.length || n.push([]), n[n.length - 1].push(a.substr(d)), d = a.length;
          break;
        default:
          n.length || n.push([]), n[n.length - 1].push(a[d]), d++;
          break;
      }
    return "/" + n.map((f) => f.join("")).join("/");
  }
  function o(a, n) {
    let d = n + 1;
    n >= 0 ? a[n + 1] === "/" && a[n + 2] === "/" && (d = n + 3) : a[0] === "/" && a[1] === "/" && (d = 2);
    const f = a.substr(d).search(/[/?#]/);
    if (f < 0 || a[d + f] !== "/")
      return a;
    const F = d + f, i = a.substr(0, F), u = a.substr(F);
    return i + c(u);
  }
  function s(a) {
    return !a || a === "#" || a === "?" || a === "/";
  }
  return st;
}
var Ne;
function Mi() {
  return Ne || (Ne = 1, (function(t) {
    var c = W && W.__createBinding || (Object.create ? (function(s, a, n, d) {
      d === void 0 && (d = n);
      var f = Object.getOwnPropertyDescriptor(a, n);
      (!f || ("get" in f ? !a.__esModule : f.writable || f.configurable)) && (f = { enumerable: !0, get: function() {
        return a[n];
      } }), Object.defineProperty(s, d, f);
    }) : (function(s, a, n, d) {
      d === void 0 && (d = n), s[d] = a[n];
    })), o = W && W.__exportStar || function(s, a) {
      for (var n in s) n !== "default" && !Object.prototype.hasOwnProperty.call(a, n) && c(a, s, n);
    };
    Object.defineProperty(t, "__esModule", { value: !0 }), o(Li(), t);
  })(W)), W;
}
var Q = {}, Xt = {}, we;
function ji() {
  return we || (we = 1, (function(t) {
    /**
     * Character classes and associated utilities for the 5th edition of XML 1.0.
     *
     * @author Louis-Dominique Dubeau
     * @license MIT
     * @copyright Louis-Dominique Dubeau
     */
    Object.defineProperty(t, "__esModule", { value: !0 }), t.CHAR = `	
\r -퟿-�𐀀-􏿿`, t.S = ` 	\r
`, t.NAME_START_CHAR = ":A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿", t.NAME_CHAR = "-" + t.NAME_START_CHAR + ".0-9·̀-ͯ‿-⁀", t.CHAR_RE = new RegExp("^[" + t.CHAR + "]$", "u"), t.S_RE = new RegExp("^[" + t.S + "]+$", "u"), t.NAME_START_CHAR_RE = new RegExp("^[" + t.NAME_START_CHAR + "]$", "u"), t.NAME_CHAR_RE = new RegExp("^[" + t.NAME_CHAR + "]$", "u"), t.NAME_RE = new RegExp("^[" + t.NAME_START_CHAR + "][" + t.NAME_CHAR + "]*$", "u"), t.NMTOKEN_RE = new RegExp("^[" + t.NAME_CHAR + "]+$", "u");
    var c = 9, o = 10, s = 13, a = 32;
    t.S_LIST = [a, o, s, c];
    function n(i) {
      return i >= a && i <= 55295 || i === o || i === s || i === c || i >= 57344 && i <= 65533 || i >= 65536 && i <= 1114111;
    }
    t.isChar = n;
    function d(i) {
      return i === a || i === o || i === s || i === c;
    }
    t.isS = d;
    function f(i) {
      return i >= 65 && i <= 90 || i >= 97 && i <= 122 || i === 58 || i === 95 || i === 8204 || i === 8205 || i >= 192 && i <= 214 || i >= 216 && i <= 246 || i >= 248 && i <= 767 || i >= 880 && i <= 893 || i >= 895 && i <= 8191 || i >= 8304 && i <= 8591 || i >= 11264 && i <= 12271 || i >= 12289 && i <= 55295 || i >= 63744 && i <= 64975 || i >= 65008 && i <= 65533 || i >= 65536 && i <= 983039;
    }
    t.isNameStartChar = f;
    function F(i) {
      return f(i) || i >= 48 && i <= 57 || i === 45 || i === 46 || i === 183 || i >= 768 && i <= 879 || i >= 8255 && i <= 8256;
    }
    t.isNameChar = F;
  })(Xt)), Xt;
}
var Vt = {}, ve;
function ki() {
  return ve || (ve = 1, (function(t) {
    /**
     * Character classes and associated utilities for the 2nd edition of XML 1.1.
     *
     * @author Louis-Dominique Dubeau
     * @license MIT
     * @copyright Louis-Dominique Dubeau
     */
    Object.defineProperty(t, "__esModule", { value: !0 }), t.CHAR = "-퟿-�𐀀-􏿿", t.RESTRICTED_CHAR = "-\b\v\f---", t.S = ` 	\r
`, t.NAME_START_CHAR = ":A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿", t.NAME_CHAR = "-" + t.NAME_START_CHAR + ".0-9·̀-ͯ‿-⁀", t.CHAR_RE = new RegExp("^[" + t.CHAR + "]$", "u"), t.RESTRICTED_CHAR_RE = new RegExp("^[" + t.RESTRICTED_CHAR + "]$", "u"), t.S_RE = new RegExp("^[" + t.S + "]+$", "u"), t.NAME_START_CHAR_RE = new RegExp("^[" + t.NAME_START_CHAR + "]$", "u"), t.NAME_CHAR_RE = new RegExp("^[" + t.NAME_CHAR + "]$", "u"), t.NAME_RE = new RegExp("^[" + t.NAME_START_CHAR + "][" + t.NAME_CHAR + "]*$", "u"), t.NMTOKEN_RE = new RegExp("^[" + t.NAME_CHAR + "]+$", "u");
    var c = 9, o = 10, s = 13, a = 32;
    t.S_LIST = [a, o, s, c];
    function n(r) {
      return r >= 1 && r <= 55295 || r >= 57344 && r <= 65533 || r >= 65536 && r <= 1114111;
    }
    t.isChar = n;
    function d(r) {
      return r >= 1 && r <= 8 || r === 11 || r === 12 || r >= 14 && r <= 31 || r >= 127 && r <= 132 || r >= 134 && r <= 159;
    }
    t.isRestrictedChar = d;
    function f(r) {
      return r === 9 || r === 10 || r === 13 || r > 31 && r < 127 || r === 133 || r > 159 && r <= 55295 || r >= 57344 && r <= 65533 || r >= 65536 && r <= 1114111;
    }
    t.isCharAndNotRestricted = f;
    function F(r) {
      return r === a || r === o || r === s || r === c;
    }
    t.isS = F;
    function i(r) {
      return r >= 65 && r <= 90 || r >= 97 && r <= 122 || r === 58 || r === 95 || r === 8204 || r === 8205 || r >= 192 && r <= 214 || r >= 216 && r <= 246 || r >= 248 && r <= 767 || r >= 880 && r <= 893 || r >= 895 && r <= 8191 || r >= 8304 && r <= 8591 || r >= 11264 && r <= 12271 || r >= 12289 && r <= 55295 || r >= 63744 && r <= 64975 || r >= 65008 && r <= 65533 || r >= 65536 && r <= 983039;
    }
    t.isNameStartChar = i;
    function u(r) {
      return i(r) || r >= 48 && r <= 57 || r === 45 || r === 46 || r === 183 || r >= 768 && r <= 879 || r >= 8255 && r <= 8256;
    }
    t.isNameChar = u;
  })(Vt)), Vt;
}
var Gt = {}, ye;
function Ii() {
  return ye || (ye = 1, (function(t) {
    /**
     * Character class utilities for XML NS 1.0 edition 3.
     *
     * @author Louis-Dominique Dubeau
     * @license MIT
     * @copyright Louis-Dominique Dubeau
     */
    Object.defineProperty(t, "__esModule", { value: !0 }), t.NC_NAME_START_CHAR = "A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌-‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿", t.NC_NAME_CHAR = "-" + t.NC_NAME_START_CHAR + ".0-9·̀-ͯ‿-⁀", t.NC_NAME_START_CHAR_RE = new RegExp("^[" + t.NC_NAME_START_CHAR + "]$", "u"), t.NC_NAME_CHAR_RE = new RegExp("^[" + t.NC_NAME_CHAR + "]$", "u"), t.NC_NAME_RE = new RegExp("^[" + t.NC_NAME_START_CHAR + "][" + t.NC_NAME_CHAR + "]*$", "u");
    function c(s) {
      return s >= 65 && s <= 90 || s === 95 || s >= 97 && s <= 122 || s >= 192 && s <= 214 || s >= 216 && s <= 246 || s >= 248 && s <= 767 || s >= 880 && s <= 893 || s >= 895 && s <= 8191 || s >= 8204 && s <= 8205 || s >= 8304 && s <= 8591 || s >= 11264 && s <= 12271 || s >= 12289 && s <= 55295 || s >= 63744 && s <= 64975 || s >= 65008 && s <= 65533 || s >= 65536 && s <= 983039;
    }
    t.isNCNameStartChar = c;
    function o(s) {
      return c(s) || s === 45 || s === 46 || s >= 48 && s <= 57 || s === 183 || s >= 768 && s <= 879 || s >= 8255 && s <= 8256;
    }
    t.isNCNameChar = o;
  })(Gt)), Gt;
}
var Te;
function qi() {
  if (Te) return Q;
  Te = 1, Object.defineProperty(Q, "__esModule", { value: !0 }), Q.SaxesParser = Q.EVENTS = void 0;
  const t = ji(), c = ki(), o = Ii();
  var s = t.isS, a = t.isChar, n = t.isNameStartChar, d = t.isNameChar, f = t.S_LIST, F = t.NAME_RE, i = c.isChar, u = o.isNCNameStartChar, r = o.isNCNameChar, x = o.NC_NAME_RE;
  const _ = "http://www.w3.org/XML/1998/namespace", p = "http://www.w3.org/2000/xmlns/", C = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment
    __proto__: null,
    xml: _,
    xmlns: p
  }, S = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment
    __proto__: null,
    amp: "&",
    gt: ">",
    lt: "<",
    quot: '"',
    apos: "'"
  }, m = -1, w = -2, E = 0, T = 1, D = 2, v = 3, g = 4, A = 5, $ = 6, I = 7, P = 8, K = 9, H = 10, lt = 11, $t = 12, L = 13, Z = 14, gt = 15, ne = 16, ut = 17, Ot = 18, ci = 19, Lt = 20, hi = 21, di = 22, fi = 23, oe = 24, Mt = 25, Ct = 26, le = 27, pi = 28, mi = 29, ue = 30, bi = 31, Fi = 32, X = 33, xi = 34, jt = 35, ct = 36, kt = 37, Ei = 38, ce = 39, he = 40, _i = 41, de = 42, gi = 43, Ci = 44, It = 9, q = 10, qt = 13, fe = 32, pe = 33, me = 34, ht = 38, be = 39, Dt = 45, St = 47, Di = 59, B = 60, J = 61, O = 62, M = 63, Fe = 91, tt = 93, xe = 133, Ee = 8232, Nt = (k) => k === me || k === be, _e = [me, be], Si = [..._e, Fe, O], Ni = [..._e, B, tt], wi = [J, M, ...f], vi = [...f, O, ht, B];
  function Bt(k, e, l) {
    switch (e) {
      case "xml":
        l !== _ && k.fail(`xml prefix must be bound to ${_}.`);
        break;
      case "xmlns":
        l !== p && k.fail(`xmlns prefix must be bound to ${p}.`);
        break;
    }
    switch (l) {
      case p:
        k.fail(e === "" ? `the default namespace may not be set to ${l}.` : `may not assign a prefix (even "xmlns") to the URI ${p}.`);
        break;
      case _:
        switch (e) {
          case "xml":
            break;
          case "":
            k.fail(`the default namespace may not be set to ${l}.`);
            break;
          default:
            k.fail("may not assign the xml namespace to another prefix.");
        }
        break;
    }
  }
  function yi(k, e) {
    for (const l of Object.keys(e))
      Bt(k, l, e[l]);
  }
  const Ti = (k) => x.test(k), Ai = (k) => F.test(k), V = 0, ge = 1, Ht = 2;
  Q.EVENTS = [
    "xmldecl",
    "text",
    "processinginstruction",
    "doctype",
    "comment",
    "opentagstart",
    "attribute",
    "opentag",
    "closetag",
    "cdata",
    "error",
    "end",
    "ready"
  ];
  const Ce = {
    xmldecl: "xmldeclHandler",
    text: "textHandler",
    processinginstruction: "piHandler",
    doctype: "doctypeHandler",
    comment: "commentHandler",
    opentagstart: "openTagStartHandler",
    attribute: "attributeHandler",
    opentag: "openTagHandler",
    closetag: "closeTagHandler",
    cdata: "cdataHandler",
    error: "errorHandler",
    end: "endHandler",
    ready: "readyHandler"
  };
  class Ri {
    /**
     * Indicates whether or not the parser is closed. If ``true``, wait for
     * the ``ready`` event to write again.
     */
    get closed() {
      return this._closed;
    }
    /**
     * @param opt The parser options.
     */
    constructor(e) {
      this.opt = e ?? {}, this.fragmentOpt = !!this.opt.fragment;
      const l = this.xmlnsOpt = !!this.opt.xmlns;
      if (this.trackPosition = this.opt.position !== !1, this.fileName = this.opt.fileName, l) {
        this.nameStartCheck = u, this.nameCheck = r, this.isName = Ti, this.processAttribs = this.processAttribsNS, this.pushAttrib = this.pushAttribNS, this.ns = Object.assign({ __proto__: null }, C);
        const h = this.opt.additionalNamespaces;
        h != null && (yi(this, h), Object.assign(this.ns, h));
      } else
        this.nameStartCheck = n, this.nameCheck = d, this.isName = Ai, this.processAttribs = this.processAttribsPlain, this.pushAttrib = this.pushAttribPlain;
      this.stateTable = [
        /* eslint-disable @typescript-eslint/unbound-method */
        this.sBegin,
        this.sBeginWhitespace,
        this.sDoctype,
        this.sDoctypeQuote,
        this.sDTD,
        this.sDTDQuoted,
        this.sDTDOpenWaka,
        this.sDTDOpenWakaBang,
        this.sDTDComment,
        this.sDTDCommentEnding,
        this.sDTDCommentEnded,
        this.sDTDPI,
        this.sDTDPIEnding,
        this.sText,
        this.sEntity,
        this.sOpenWaka,
        this.sOpenWakaBang,
        this.sComment,
        this.sCommentEnding,
        this.sCommentEnded,
        this.sCData,
        this.sCDataEnding,
        this.sCDataEnding2,
        this.sPIFirstChar,
        this.sPIRest,
        this.sPIBody,
        this.sPIEnding,
        this.sXMLDeclNameStart,
        this.sXMLDeclName,
        this.sXMLDeclEq,
        this.sXMLDeclValueStart,
        this.sXMLDeclValue,
        this.sXMLDeclSeparator,
        this.sXMLDeclEnding,
        this.sOpenTag,
        this.sOpenTagSlash,
        this.sAttrib,
        this.sAttribName,
        this.sAttribNameSawWhite,
        this.sAttribValue,
        this.sAttribValueQuoted,
        this.sAttribValueClosed,
        this.sAttribValueUnquoted,
        this.sCloseTag,
        this.sCloseTagSawWhite
        /* eslint-enable @typescript-eslint/unbound-method */
      ], this._init();
    }
    _init() {
      var e;
      this.openWakaBang = "", this.text = "", this.name = "", this.piTarget = "", this.entity = "", this.q = null, this.tags = [], this.tag = null, this.topNS = null, this.chunk = "", this.chunkPosition = 0, this.i = 0, this.prevI = 0, this.carriedFromPrevious = void 0, this.forbiddenState = V, this.attribList = [];
      const { fragmentOpt: l } = this;
      this.state = l ? L : E, this.reportedTextBeforeRoot = this.reportedTextAfterRoot = this.closedRoot = this.sawRoot = l, this.xmlDeclPossible = !l, this.xmlDeclExpects = ["version"], this.entityReturnState = void 0;
      let { defaultXMLVersion: h } = this.opt;
      if (h === void 0) {
        if (this.opt.forceXMLVersion === !0)
          throw new Error("forceXMLVersion set but defaultXMLVersion is not set");
        h = "1.0";
      }
      this.setXMLVersion(h), this.positionAtNewLine = 0, this.doctype = !1, this._closed = !1, this.xmlDecl = {
        version: void 0,
        encoding: void 0,
        standalone: void 0
      }, this.line = 1, this.column = 0, this.ENTITIES = Object.create(S), (e = this.readyHandler) === null || e === void 0 || e.call(this);
    }
    /**
     * The stream position the parser is currently looking at. This field is
     * zero-based.
     *
     * This field is not based on counting Unicode characters but is to be
     * interpreted as a plain index into a JavaScript string.
     */
    get position() {
      return this.chunkPosition + this.i;
    }
    /**
     * The column number of the next character to be read by the parser.  *
     * This field is zero-based. (The first column in a line is 0.)
     *
     * This field reports the index at which the next character would be in the
     * line if the line were represented as a JavaScript string.  Note that this
     * *can* be different to a count based on the number of *Unicode characters*
     * due to how JavaScript handles astral plane characters.
     *
     * See [[column]] for a number that corresponds to a count of Unicode
     * characters.
     */
    get columnIndex() {
      return this.position - this.positionAtNewLine;
    }
    /**
     * Set an event listener on an event. The parser supports one handler per
     * event type. If you try to set an event handler over an existing handler,
     * the old handler is silently overwritten.
     *
     * @param name The event to listen to.
     *
     * @param handler The handler to set.
     */
    on(e, l) {
      this[Ce[e]] = l;
    }
    /**
     * Unset an event handler.
     *
     * @parma name The event to stop listening to.
     */
    off(e) {
      this[Ce[e]] = void 0;
    }
    /**
     * Make an error object. The error object will have a message that contains
     * the ``fileName`` option passed at the creation of the parser. If position
     * tracking was turned on, it will also have line and column number
     * information.
     *
     * @param message The message describing the error to report.
     *
     * @returns An error object with a properly formatted message.
     */
    makeError(e) {
      var l;
      let h = (l = this.fileName) !== null && l !== void 0 ? l : "";
      return this.trackPosition && (h.length > 0 && (h += ":"), h += `${this.line}:${this.column}`), h.length > 0 && (h += ": "), new Error(h + e);
    }
    /**
     * Report a parsing error. This method is made public so that client code may
     * check for issues that are outside the scope of this project and can report
     * errors.
     *
     * @param message The error to report.
     *
     * @returns this
     */
    fail(e) {
      const l = this.makeError(e), h = this.errorHandler;
      if (h === void 0)
        throw l;
      return h(l), this;
    }
    /**
     * Write a XML data to the parser.
     *
     * @param chunk The XML data to write.
     *
     * @returns this
     */
    // We do need object for the type here. Yes, it often causes problems
    // but not in this case.
    write(e) {
      if (this.closed)
        return this.fail("cannot write after close; assign an onready handler.");
      let l = !1;
      e === null ? (l = !0, e = "") : typeof e == "object" && (e = e.toString()), this.carriedFromPrevious !== void 0 && (e = `${this.carriedFromPrevious}${e}`, this.carriedFromPrevious = void 0);
      let h = e.length;
      const b = e.charCodeAt(h - 1);
      !l && // A trailing CR or surrogate must be carried over to the next
      // chunk.
      (b === qt || b >= 55296 && b <= 56319) && (this.carriedFromPrevious = e[h - 1], h--, e = e.slice(0, h));
      const { stateTable: N } = this;
      for (this.chunk = e, this.i = 0; this.i < h; )
        N[this.state].call(this);
      return this.chunkPosition += h, l ? this.end() : this;
    }
    /**
     * Close the current stream. Perform final well-formedness checks and reset
     * the parser tstate.
     *
     * @returns this
     */
    close() {
      return this.write(null);
    }
    /**
     * Get a single code point out of the current chunk. This updates the current
     * position if we do position tracking.
     *
     * This is the algorithm to use for XML 1.0.
     *
     * @returns The character read.
     */
    getCode10() {
      const { chunk: e, i: l } = this;
      if (this.prevI = l, this.i = l + 1, l >= e.length)
        return m;
      const h = e.charCodeAt(l);
      if (this.column++, h < 55296) {
        if (h >= fe || h === It)
          return h;
        switch (h) {
          case q:
            return this.line++, this.column = 0, this.positionAtNewLine = this.position, q;
          case qt:
            return e.charCodeAt(l + 1) === q && (this.i = l + 2), this.line++, this.column = 0, this.positionAtNewLine = this.position, w;
          default:
            return this.fail("disallowed character."), h;
        }
      }
      if (h > 56319)
        return h >= 57344 && h <= 65533 || this.fail("disallowed character."), h;
      const b = 65536 + (h - 55296) * 1024 + (e.charCodeAt(l + 1) - 56320);
      return this.i = l + 2, b > 1114111 && this.fail("disallowed character."), b;
    }
    /**
     * Get a single code point out of the current chunk. This updates the current
     * position if we do position tracking.
     *
     * This is the algorithm to use for XML 1.1.
     *
     * @returns {number} The character read.
     */
    getCode11() {
      const { chunk: e, i: l } = this;
      if (this.prevI = l, this.i = l + 1, l >= e.length)
        return m;
      const h = e.charCodeAt(l);
      if (this.column++, h < 55296) {
        if (h > 31 && h < 127 || h > 159 && h !== Ee || h === It)
          return h;
        switch (h) {
          case q:
            return this.line++, this.column = 0, this.positionAtNewLine = this.position, q;
          case qt: {
            const N = e.charCodeAt(l + 1);
            (N === q || N === xe) && (this.i = l + 2);
          }
          /* yes, fall through */
          case xe:
          // 0x85
          case Ee:
            return this.line++, this.column = 0, this.positionAtNewLine = this.position, w;
          default:
            return this.fail("disallowed character."), h;
        }
      }
      if (h > 56319)
        return h >= 57344 && h <= 65533 || this.fail("disallowed character."), h;
      const b = 65536 + (h - 55296) * 1024 + (e.charCodeAt(l + 1) - 56320);
      return this.i = l + 2, b > 1114111 && this.fail("disallowed character."), b;
    }
    /**
     * Like ``getCode`` but with the return value normalized so that ``NL`` is
     * returned for ``NL_LIKE``.
     */
    getCodeNorm() {
      const e = this.getCode();
      return e === w ? q : e;
    }
    unget() {
      this.i = this.prevI, this.column--;
    }
    /**
     * Capture characters into a buffer until encountering one of a set of
     * characters.
     *
     * @param chars An array of codepoints. Encountering a character in the array
     * ends the capture. (``chars`` may safely contain ``NL``.)
     *
     * @return The character code that made the capture end, or ``EOC`` if we hit
     * the end of the chunk. The return value cannot be NL_LIKE: NL is returned
     * instead.
     */
    captureTo(e) {
      let { i: l } = this;
      const { chunk: h } = this;
      for (; ; ) {
        const b = this.getCode(), N = b === w, y = N ? q : b;
        if (y === m || e.includes(y))
          return this.text += h.slice(l, this.prevI), y;
        N && (this.text += `${h.slice(l, this.prevI)}
`, l = this.i);
      }
    }
    /**
     * Capture characters into a buffer until encountering a character.
     *
     * @param char The codepoint that ends the capture. **NOTE ``char`` MAY NOT
     * CONTAIN ``NL``.** Passing ``NL`` will result in buggy behavior.
     *
     * @return ``true`` if we ran into the character. Otherwise, we ran into the
     * end of the current chunk.
     */
    captureToChar(e) {
      let { i: l } = this;
      const { chunk: h } = this;
      for (; ; ) {
        let b = this.getCode();
        switch (b) {
          case w:
            this.text += `${h.slice(l, this.prevI)}
`, l = this.i, b = q;
            break;
          case m:
            return this.text += h.slice(l), !1;
        }
        if (b === e)
          return this.text += h.slice(l, this.prevI), !0;
      }
    }
    /**
     * Capture characters that satisfy ``isNameChar`` into the ``name`` field of
     * this parser.
     *
     * @return The character code that made the test fail, or ``EOC`` if we hit
     * the end of the chunk. The return value cannot be NL_LIKE: NL is returned
     * instead.
     */
    captureNameChars() {
      const { chunk: e, i: l } = this;
      for (; ; ) {
        const h = this.getCode();
        if (h === m)
          return this.name += e.slice(l), m;
        if (!d(h))
          return this.name += e.slice(l, this.prevI), h === w ? q : h;
      }
    }
    /**
     * Skip white spaces.
     *
     * @return The character that ended the skip, or ``EOC`` if we hit
     * the end of the chunk. The return value cannot be NL_LIKE: NL is returned
     * instead.
     */
    skipSpaces() {
      for (; ; ) {
        const e = this.getCodeNorm();
        if (e === m || !s(e))
          return e;
      }
    }
    setXMLVersion(e) {
      this.currentXMLVersion = e, e === "1.0" ? (this.isChar = a, this.getCode = this.getCode10) : (this.isChar = i, this.getCode = this.getCode11);
    }
    // STATE ENGINE METHODS
    // This needs to be a state separate from S_BEGIN_WHITESPACE because we want
    // to be sure never to come back to this state later.
    sBegin() {
      this.chunk.charCodeAt(0) === 65279 && (this.i++, this.column++), this.state = T;
    }
    sBeginWhitespace() {
      const e = this.i, l = this.skipSpaces();
      switch (this.prevI !== e && (this.xmlDeclPossible = !1), l) {
        case B:
          if (this.state = gt, this.text.length !== 0)
            throw new Error("no-empty text at start");
          break;
        case m:
          break;
        default:
          this.unget(), this.state = L, this.xmlDeclPossible = !1;
      }
    }
    sDoctype() {
      var e;
      const l = this.captureTo(Si);
      switch (l) {
        case O: {
          (e = this.doctypeHandler) === null || e === void 0 || e.call(this, this.text), this.text = "", this.state = L, this.doctype = !0;
          break;
        }
        case m:
          break;
        default:
          this.text += String.fromCodePoint(l), l === Fe ? this.state = g : Nt(l) && (this.state = v, this.q = l);
      }
    }
    sDoctypeQuote() {
      const e = this.q;
      this.captureToChar(e) && (this.text += String.fromCodePoint(e), this.q = null, this.state = D);
    }
    sDTD() {
      const e = this.captureTo(Ni);
      e !== m && (this.text += String.fromCodePoint(e), e === tt ? this.state = D : e === B ? this.state = $ : Nt(e) && (this.state = A, this.q = e));
    }
    sDTDQuoted() {
      const e = this.q;
      this.captureToChar(e) && (this.text += String.fromCodePoint(e), this.state = g, this.q = null);
    }
    sDTDOpenWaka() {
      const e = this.getCodeNorm();
      switch (this.text += String.fromCodePoint(e), e) {
        case pe:
          this.state = I, this.openWakaBang = "";
          break;
        case M:
          this.state = lt;
          break;
        default:
          this.state = g;
      }
    }
    sDTDOpenWakaBang() {
      const e = String.fromCodePoint(this.getCodeNorm()), l = this.openWakaBang += e;
      this.text += e, l !== "-" && (this.state = l === "--" ? P : g, this.openWakaBang = "");
    }
    sDTDComment() {
      this.captureToChar(Dt) && (this.text += "-", this.state = K);
    }
    sDTDCommentEnding() {
      const e = this.getCodeNorm();
      this.text += String.fromCodePoint(e), this.state = e === Dt ? H : P;
    }
    sDTDCommentEnded() {
      const e = this.getCodeNorm();
      this.text += String.fromCodePoint(e), e === O ? this.state = g : (this.fail("malformed comment."), this.state = P);
    }
    sDTDPI() {
      this.captureToChar(M) && (this.text += "?", this.state = $t);
    }
    sDTDPIEnding() {
      const e = this.getCodeNorm();
      this.text += String.fromCodePoint(e), e === O && (this.state = g);
    }
    sText() {
      this.tags.length !== 0 ? this.handleTextInRoot() : this.handleTextOutsideRoot();
    }
    sEntity() {
      let { i: e } = this;
      const { chunk: l } = this;
      t:
        for (; ; )
          switch (this.getCode()) {
            case w:
              this.entity += `${l.slice(e, this.prevI)}
`, e = this.i;
              break;
            case Di: {
              const { entityReturnState: h } = this, b = this.entity + l.slice(e, this.prevI);
              this.state = h;
              let N;
              b === "" ? (this.fail("empty entity name."), N = "&;") : (N = this.parseEntity(b), this.entity = ""), (h !== L || this.textHandler !== void 0) && (this.text += N);
              break t;
            }
            case m:
              this.entity += l.slice(e);
              break t;
          }
    }
    sOpenWaka() {
      const e = this.getCode();
      if (n(e))
        this.state = xi, this.unget(), this.xmlDeclPossible = !1;
      else
        switch (e) {
          case St:
            this.state = gi, this.xmlDeclPossible = !1;
            break;
          case pe:
            this.state = ne, this.openWakaBang = "", this.xmlDeclPossible = !1;
            break;
          case M:
            this.state = fi;
            break;
          default:
            this.fail("disallowed character in tag name"), this.state = L, this.xmlDeclPossible = !1;
        }
    }
    sOpenWakaBang() {
      switch (this.openWakaBang += String.fromCodePoint(this.getCodeNorm()), this.openWakaBang) {
        case "[CDATA[":
          !this.sawRoot && !this.reportedTextBeforeRoot && (this.fail("text data outside of root node."), this.reportedTextBeforeRoot = !0), this.closedRoot && !this.reportedTextAfterRoot && (this.fail("text data outside of root node."), this.reportedTextAfterRoot = !0), this.state = Lt, this.openWakaBang = "";
          break;
        case "--":
          this.state = ut, this.openWakaBang = "";
          break;
        case "DOCTYPE":
          this.state = D, (this.doctype || this.sawRoot) && this.fail("inappropriately located doctype declaration."), this.openWakaBang = "";
          break;
        default:
          this.openWakaBang.length >= 7 && this.fail("incorrect syntax.");
      }
    }
    sComment() {
      this.captureToChar(Dt) && (this.state = Ot);
    }
    sCommentEnding() {
      var e;
      const l = this.getCodeNorm();
      l === Dt ? (this.state = ci, (e = this.commentHandler) === null || e === void 0 || e.call(this, this.text), this.text = "") : (this.text += `-${String.fromCodePoint(l)}`, this.state = ut);
    }
    sCommentEnded() {
      const e = this.getCodeNorm();
      e !== O ? (this.fail("malformed comment."), this.text += `--${String.fromCodePoint(e)}`, this.state = ut) : this.state = L;
    }
    sCData() {
      this.captureToChar(tt) && (this.state = hi);
    }
    sCDataEnding() {
      const e = this.getCodeNorm();
      e === tt ? this.state = di : (this.text += `]${String.fromCodePoint(e)}`, this.state = Lt);
    }
    sCDataEnding2() {
      var e;
      const l = this.getCodeNorm();
      switch (l) {
        case O: {
          (e = this.cdataHandler) === null || e === void 0 || e.call(this, this.text), this.text = "", this.state = L;
          break;
        }
        case tt:
          this.text += "]";
          break;
        default:
          this.text += `]]${String.fromCodePoint(l)}`, this.state = Lt;
      }
    }
    // We need this separate state to check the first character fo the pi target
    // with this.nameStartCheck which allows less characters than this.nameCheck.
    sPIFirstChar() {
      const e = this.getCodeNorm();
      this.nameStartCheck(e) ? (this.piTarget += String.fromCodePoint(e), this.state = oe) : e === M || s(e) ? (this.fail("processing instruction without a target."), this.state = e === M ? Ct : Mt) : (this.fail("disallowed character in processing instruction name."), this.piTarget += String.fromCodePoint(e), this.state = oe);
    }
    sPIRest() {
      const { chunk: e, i: l } = this;
      for (; ; ) {
        const h = this.getCodeNorm();
        if (h === m) {
          this.piTarget += e.slice(l);
          return;
        }
        if (!this.nameCheck(h)) {
          this.piTarget += e.slice(l, this.prevI);
          const b = h === M;
          b || s(h) ? this.piTarget === "xml" ? (this.xmlDeclPossible || this.fail("an XML declaration must be at the start of the document."), this.state = b ? X : le) : this.state = b ? Ct : Mt : (this.fail("disallowed character in processing instruction name."), this.piTarget += String.fromCodePoint(h));
          break;
        }
      }
    }
    sPIBody() {
      if (this.text.length === 0) {
        const e = this.getCodeNorm();
        e === M ? this.state = Ct : s(e) || (this.text = String.fromCodePoint(e));
      } else this.captureToChar(M) && (this.state = Ct);
    }
    sPIEnding() {
      var e;
      const l = this.getCodeNorm();
      if (l === O) {
        const { piTarget: h } = this;
        h.toLowerCase() === "xml" && this.fail("the XML declaration must appear at the start of the document."), (e = this.piHandler) === null || e === void 0 || e.call(this, {
          target: h,
          body: this.text
        }), this.piTarget = this.text = "", this.state = L;
      } else l === M ? this.text += "?" : (this.text += `?${String.fromCodePoint(l)}`, this.state = Mt);
      this.xmlDeclPossible = !1;
    }
    sXMLDeclNameStart() {
      const e = this.skipSpaces();
      if (e === M) {
        this.state = X;
        return;
      }
      e !== m && (this.state = pi, this.name = String.fromCodePoint(e));
    }
    sXMLDeclName() {
      const e = this.captureTo(wi);
      if (e === M) {
        this.state = X, this.name += this.text, this.text = "", this.fail("XML declaration is incomplete.");
        return;
      }
      if (s(e) || e === J) {
        if (this.name += this.text, this.text = "", !this.xmlDeclExpects.includes(this.name))
          switch (this.name.length) {
            case 0:
              this.fail("did not expect any more name/value pairs.");
              break;
            case 1:
              this.fail(`expected the name ${this.xmlDeclExpects[0]}.`);
              break;
            default:
              this.fail(`expected one of ${this.xmlDeclExpects.join(", ")}`);
          }
        this.state = e === J ? ue : mi;
      }
    }
    sXMLDeclEq() {
      const e = this.getCodeNorm();
      if (e === M) {
        this.state = X, this.fail("XML declaration is incomplete.");
        return;
      }
      s(e) || (e !== J && this.fail("value required."), this.state = ue);
    }
    sXMLDeclValueStart() {
      const e = this.getCodeNorm();
      if (e === M) {
        this.state = X, this.fail("XML declaration is incomplete.");
        return;
      }
      s(e) || (Nt(e) ? this.q = e : (this.fail("value must be quoted."), this.q = fe), this.state = bi);
    }
    sXMLDeclValue() {
      const e = this.captureTo([this.q, M]);
      if (e === M) {
        this.state = X, this.text = "", this.fail("XML declaration is incomplete.");
        return;
      }
      if (e === m)
        return;
      const l = this.text;
      switch (this.text = "", this.name) {
        case "version": {
          this.xmlDeclExpects = ["encoding", "standalone"];
          const h = l;
          this.xmlDecl.version = h, /^1\.[0-9]+$/.test(h) ? this.opt.forceXMLVersion || this.setXMLVersion(h) : this.fail("version number must match /^1\\.[0-9]+$/.");
          break;
        }
        case "encoding":
          /^[A-Za-z][A-Za-z0-9._-]*$/.test(l) || this.fail("encoding value must match 	/^[A-Za-z0-9][A-Za-z0-9._-]*$/."), this.xmlDeclExpects = ["standalone"], this.xmlDecl.encoding = l;
          break;
        case "standalone":
          l !== "yes" && l !== "no" && this.fail('standalone value must match "yes" or "no".'), this.xmlDeclExpects = [], this.xmlDecl.standalone = l;
          break;
      }
      this.name = "", this.state = Fi;
    }
    sXMLDeclSeparator() {
      const e = this.getCodeNorm();
      if (e === M) {
        this.state = X;
        return;
      }
      s(e) || (this.fail("whitespace required."), this.unget()), this.state = le;
    }
    sXMLDeclEnding() {
      var e;
      this.getCodeNorm() === O ? (this.piTarget !== "xml" ? this.fail("processing instructions are not allowed before root.") : this.name !== "version" && this.xmlDeclExpects.includes("version") && this.fail("XML declaration must contain a version."), (e = this.xmldeclHandler) === null || e === void 0 || e.call(this, this.xmlDecl), this.name = "", this.piTarget = this.text = "", this.state = L) : this.fail("The character ? is disallowed anywhere in XML declarations."), this.xmlDeclPossible = !1;
    }
    sOpenTag() {
      var e;
      const l = this.captureNameChars();
      if (l === m)
        return;
      const h = this.tag = {
        name: this.name,
        attributes: /* @__PURE__ */ Object.create(null)
      };
      switch (this.name = "", this.xmlnsOpt && (this.topNS = h.ns = /* @__PURE__ */ Object.create(null)), (e = this.openTagStartHandler) === null || e === void 0 || e.call(this, h), this.sawRoot = !0, !this.fragmentOpt && this.closedRoot && this.fail("documents may contain only one root."), l) {
        case O:
          this.openTag();
          break;
        case St:
          this.state = jt;
          break;
        default:
          s(l) || this.fail("disallowed character in tag name."), this.state = ct;
      }
    }
    sOpenTagSlash() {
      this.getCode() === O ? this.openSelfClosingTag() : (this.fail("forward-slash in opening tag not followed by >."), this.state = ct);
    }
    sAttrib() {
      const e = this.skipSpaces();
      e !== m && (n(e) ? (this.unget(), this.state = kt) : e === O ? this.openTag() : e === St ? this.state = jt : this.fail("disallowed character in attribute name."));
    }
    sAttribName() {
      const e = this.captureNameChars();
      e === J ? this.state = ce : s(e) ? this.state = Ei : e === O ? (this.fail("attribute without value."), this.pushAttrib(this.name, this.name), this.name = this.text = "", this.openTag()) : e !== m && this.fail("disallowed character in attribute name.");
    }
    sAttribNameSawWhite() {
      const e = this.skipSpaces();
      switch (e) {
        case m:
          return;
        case J:
          this.state = ce;
          break;
        default:
          this.fail("attribute without value."), this.text = "", this.name = "", e === O ? this.openTag() : n(e) ? (this.unget(), this.state = kt) : (this.fail("disallowed character in attribute name."), this.state = ct);
      }
    }
    sAttribValue() {
      const e = this.getCodeNorm();
      Nt(e) ? (this.q = e, this.state = he) : s(e) || (this.fail("unquoted attribute value."), this.state = de, this.unget());
    }
    sAttribValueQuoted() {
      const { q: e, chunk: l } = this;
      let { i: h } = this;
      for (; ; )
        switch (this.getCode()) {
          case e:
            this.pushAttrib(this.name, this.text + l.slice(h, this.prevI)), this.name = this.text = "", this.q = null, this.state = _i;
            return;
          case ht:
            this.text += l.slice(h, this.prevI), this.state = Z, this.entityReturnState = he;
            return;
          case q:
          case w:
          case It:
            this.text += `${l.slice(h, this.prevI)} `, h = this.i;
            break;
          case B:
            this.text += l.slice(h, this.prevI), this.fail("disallowed character.");
            return;
          case m:
            this.text += l.slice(h);
            return;
        }
    }
    sAttribValueClosed() {
      const e = this.getCodeNorm();
      s(e) ? this.state = ct : e === O ? this.openTag() : e === St ? this.state = jt : n(e) ? (this.fail("no whitespace between attributes."), this.unget(), this.state = kt) : this.fail("disallowed character in attribute name.");
    }
    sAttribValueUnquoted() {
      const e = this.captureTo(vi);
      switch (e) {
        case ht:
          this.state = Z, this.entityReturnState = de;
          break;
        case B:
          this.fail("disallowed character.");
          break;
        case m:
          break;
        default:
          this.text.includes("]]>") && this.fail('the string "]]>" is disallowed in char data.'), this.pushAttrib(this.name, this.text), this.name = this.text = "", e === O ? this.openTag() : this.state = ct;
      }
    }
    sCloseTag() {
      const e = this.captureNameChars();
      e === O ? this.closeTag() : s(e) ? this.state = Ci : e !== m && this.fail("disallowed character in closing tag.");
    }
    sCloseTagSawWhite() {
      switch (this.skipSpaces()) {
        case O:
          this.closeTag();
          break;
        case m:
          break;
        default:
          this.fail("disallowed character in closing tag.");
      }
    }
    // END OF STATE ENGINE METHODS
    handleTextInRoot() {
      let { i: e, forbiddenState: l } = this;
      const { chunk: h, textHandler: b } = this;
      t:
        for (; ; )
          switch (this.getCode()) {
            case B: {
              if (this.state = gt, b !== void 0) {
                const { text: N } = this, y = h.slice(e, this.prevI);
                N.length !== 0 ? (b(N + y), this.text = "") : y.length !== 0 && b(y);
              }
              l = V;
              break t;
            }
            case ht:
              this.state = Z, this.entityReturnState = L, b !== void 0 && (this.text += h.slice(e, this.prevI)), l = V;
              break t;
            case tt:
              switch (l) {
                case V:
                  l = ge;
                  break;
                case ge:
                  l = Ht;
                  break;
                case Ht:
                  break;
                default:
                  throw new Error("impossible state");
              }
              break;
            case O:
              l === Ht && this.fail('the string "]]>" is disallowed in char data.'), l = V;
              break;
            case w:
              b !== void 0 && (this.text += `${h.slice(e, this.prevI)}
`), e = this.i, l = V;
              break;
            case m:
              b !== void 0 && (this.text += h.slice(e));
              break t;
            default:
              l = V;
          }
      this.forbiddenState = l;
    }
    handleTextOutsideRoot() {
      let { i: e } = this;
      const { chunk: l, textHandler: h } = this;
      let b = !1;
      t:
        for (; ; ) {
          const N = this.getCode();
          switch (N) {
            case B: {
              if (this.state = gt, h !== void 0) {
                const { text: y } = this, j = l.slice(e, this.prevI);
                y.length !== 0 ? (h(y + j), this.text = "") : j.length !== 0 && h(j);
              }
              break t;
            }
            case ht:
              this.state = Z, this.entityReturnState = L, h !== void 0 && (this.text += l.slice(e, this.prevI)), b = !0;
              break t;
            case w:
              h !== void 0 && (this.text += `${l.slice(e, this.prevI)}
`), e = this.i;
              break;
            case m:
              h !== void 0 && (this.text += l.slice(e));
              break t;
            default:
              s(N) || (b = !0);
          }
        }
      b && (!this.sawRoot && !this.reportedTextBeforeRoot && (this.fail("text data outside of root node."), this.reportedTextBeforeRoot = !0), this.closedRoot && !this.reportedTextAfterRoot && (this.fail("text data outside of root node."), this.reportedTextAfterRoot = !0));
    }
    pushAttribNS(e, l) {
      var h;
      const { prefix: b, local: N } = this.qname(e), y = { name: e, prefix: b, local: N, value: l };
      if (this.attribList.push(y), (h = this.attributeHandler) === null || h === void 0 || h.call(this, y), b === "xmlns") {
        const j = l.trim();
        this.currentXMLVersion === "1.0" && j === "" && this.fail("invalid attempt to undefine prefix in XML 1.0"), this.topNS[N] = j, Bt(this, N, j);
      } else if (e === "xmlns") {
        const j = l.trim();
        this.topNS[""] = j, Bt(this, "", j);
      }
    }
    pushAttribPlain(e, l) {
      var h;
      const b = { name: e, value: l };
      this.attribList.push(b), (h = this.attributeHandler) === null || h === void 0 || h.call(this, b);
    }
    /**
     * End parsing. This performs final well-formedness checks and resets the
     * parser to a clean state.
     *
     * @returns this
     */
    end() {
      var e, l;
      this.sawRoot || this.fail("document must contain a root element.");
      const { tags: h } = this;
      for (; h.length > 0; ) {
        const N = h.pop();
        this.fail(`unclosed tag: ${N.name}`);
      }
      this.state !== E && this.state !== L && this.fail("unexpected end.");
      const { text: b } = this;
      return b.length !== 0 && ((e = this.textHandler) === null || e === void 0 || e.call(this, b), this.text = ""), this._closed = !0, (l = this.endHandler) === null || l === void 0 || l.call(this), this._init(), this;
    }
    /**
     * Resolve a namespace prefix.
     *
     * @param prefix The prefix to resolve.
     *
     * @returns The namespace URI or ``undefined`` if the prefix is not defined.
     */
    resolve(e) {
      var l, h;
      let b = this.topNS[e];
      if (b !== void 0)
        return b;
      const { tags: N } = this;
      for (let y = N.length - 1; y >= 0; y--)
        if (b = N[y].ns[e], b !== void 0)
          return b;
      return b = this.ns[e], b !== void 0 ? b : (h = (l = this.opt).resolvePrefix) === null || h === void 0 ? void 0 : h.call(l, e);
    }
    /**
     * Parse a qname into its prefix and local name parts.
     *
     * @param name The name to parse
     *
     * @returns
     */
    qname(e) {
      const l = e.indexOf(":");
      if (l === -1)
        return { prefix: "", local: e };
      const h = e.slice(l + 1), b = e.slice(0, l);
      return (b === "" || h === "" || h.includes(":")) && this.fail(`malformed name: ${e}.`), { prefix: b, local: h };
    }
    processAttribsNS() {
      var e;
      const { attribList: l } = this, h = this.tag;
      {
        const { prefix: y, local: j } = this.qname(h.name);
        h.prefix = y, h.local = j;
        const et = h.uri = (e = this.resolve(y)) !== null && e !== void 0 ? e : "";
        y !== "" && (y === "xmlns" && this.fail('tags may not have "xmlns" as prefix.'), et === "" && (this.fail(`unbound namespace prefix: ${JSON.stringify(y)}.`), h.uri = y));
      }
      if (l.length === 0)
        return;
      const { attributes: b } = h, N = /* @__PURE__ */ new Set();
      for (const y of l) {
        const { name: j, prefix: et, local: Pi } = y;
        let it, dt;
        et === "" ? (it = j === "xmlns" ? p : "", dt = j) : (it = this.resolve(et), it === void 0 && (this.fail(`unbound namespace prefix: ${JSON.stringify(et)}.`), it = et), dt = `{${it}}${Pi}`), N.has(dt) && this.fail(`duplicate attribute: ${dt}.`), N.add(dt), y.uri = it, b[j] = y;
      }
      this.attribList = [];
    }
    processAttribsPlain() {
      const { attribList: e } = this, l = this.tag.attributes;
      for (const { name: h, value: b } of e)
        l[h] !== void 0 && this.fail(`duplicate attribute: ${h}.`), l[h] = b;
      this.attribList = [];
    }
    /**
     * Handle a complete open tag. This parser code calls this once it has seen
     * the whole tag. This method checks for well-formeness and then emits
     * ``onopentag``.
     */
    openTag() {
      var e;
      this.processAttribs();
      const { tags: l } = this, h = this.tag;
      h.isSelfClosing = !1, (e = this.openTagHandler) === null || e === void 0 || e.call(this, h), l.push(h), this.state = L, this.name = "";
    }
    /**
     * Handle a complete self-closing tag. This parser code calls this once it has
     * seen the whole tag. This method checks for well-formeness and then emits
     * ``onopentag`` and ``onclosetag``.
     */
    openSelfClosingTag() {
      var e, l, h;
      this.processAttribs();
      const { tags: b } = this, N = this.tag;
      N.isSelfClosing = !0, (e = this.openTagHandler) === null || e === void 0 || e.call(this, N), (l = this.closeTagHandler) === null || l === void 0 || l.call(this, N), (this.tag = (h = b[b.length - 1]) !== null && h !== void 0 ? h : null) === null && (this.closedRoot = !0), this.state = L, this.name = "";
    }
    /**
     * Handle a complete close tag. This parser code calls this once it has seen
     * the whole tag. This method checks for well-formeness and then emits
     * ``onclosetag``.
     */
    closeTag() {
      const { tags: e, name: l } = this;
      if (this.state = L, this.name = "", l === "") {
        this.fail("weird empty close tag."), this.text += "</>";
        return;
      }
      const h = this.closeTagHandler;
      let b = e.length;
      for (; b-- > 0; ) {
        const N = this.tag = e.pop();
        if (this.topNS = N.ns, h == null || h(N), N.name === l)
          break;
        this.fail("unexpected close tag.");
      }
      b === 0 ? this.closedRoot = !0 : b < 0 && (this.fail(`unmatched closing tag: ${l}.`), this.text += `</${l}>`);
    }
    /**
     * Resolves an entity. Makes any necessary well-formedness checks.
     *
     * @param entity The entity to resolve.
     *
     * @returns The parsed entity.
     */
    parseEntity(e) {
      if (e[0] !== "#") {
        const h = this.ENTITIES[e];
        return h !== void 0 ? h : (this.fail(this.isName(e) ? "undefined entity." : "disallowed character in entity name."), `&${e};`);
      }
      let l = NaN;
      return e[1] === "x" && /^#x[0-9a-f]+$/i.test(e) ? l = parseInt(e.slice(2), 16) : /^#[0-9]+$/.test(e) && (l = parseInt(e.slice(1), 10)), this.isChar(l) ? String.fromCodePoint(l) : (this.fail("malformed character entity."), `&${e};`);
    }
  }
  return Q.SaxesParser = Ri, Q;
}
var ft = {}, Ae;
function Bi() {
  if (Ae) return ft;
  Ae = 1, Object.defineProperty(ft, "__esModule", { value: !0 }), ft.ParseError = void 0;
  let t = class extends Error {
    constructor(o, s) {
      const a = o.saxParser;
      super(o.trackPosition ? `Line ${a.line} column ${a.column + 1}: ${s}` : s);
    }
  };
  return ft.ParseError = t, ft;
}
var z = {}, pt = {}, Re;
function We() {
  if (Re) return pt;
  Re = 1, Object.defineProperty(pt, "__esModule", { value: !0 }), pt.BlankNode = void 0;
  let t = class {
    constructor(o) {
      this.termType = "BlankNode", this.value = o;
    }
    equals(o) {
      return !!o && o.termType === "BlankNode" && o.value === this.value;
    }
  };
  return pt.BlankNode = t, pt;
}
var mt = {}, bt = {}, Pe;
function Qe() {
  if (Pe) return bt;
  Pe = 1, Object.defineProperty(bt, "__esModule", { value: !0 }), bt.DefaultGraph = void 0;
  let t = class {
    constructor() {
      this.termType = "DefaultGraph", this.value = "";
    }
    equals(o) {
      return !!o && o.termType === "DefaultGraph";
    }
  };
  return bt.DefaultGraph = t, t.INSTANCE = new t(), bt;
}
var Ft = {}, xt = {}, $e;
function ie() {
  if ($e) return xt;
  $e = 1, Object.defineProperty(xt, "__esModule", { value: !0 }), xt.NamedNode = void 0;
  let t = class {
    constructor(o) {
      this.termType = "NamedNode", this.value = o;
    }
    equals(o) {
      return !!o && o.termType === "NamedNode" && o.value === this.value;
    }
  };
  return xt.NamedNode = t, xt;
}
var Oe;
function ze() {
  if (Oe) return Ft;
  Oe = 1, Object.defineProperty(Ft, "__esModule", { value: !0 }), Ft.Literal = void 0;
  const t = ie();
  let c = class Kt {
    constructor(s, a) {
      this.termType = "Literal", this.value = s, typeof a == "string" ? (this.language = a, this.datatype = Kt.RDF_LANGUAGE_STRING) : a ? (this.language = "", this.datatype = a) : (this.language = "", this.datatype = Kt.XSD_STRING);
    }
    equals(s) {
      return !!s && s.termType === "Literal" && s.value === this.value && s.language === this.language && this.datatype.equals(s.datatype);
    }
  };
  return Ft.Literal = c, c.RDF_LANGUAGE_STRING = new t.NamedNode("http://www.w3.org/1999/02/22-rdf-syntax-ns#langString"), c.XSD_STRING = new t.NamedNode("http://www.w3.org/2001/XMLSchema#string"), Ft;
}
var Et = {}, Le;
function Ye() {
  if (Le) return Et;
  Le = 1, Object.defineProperty(Et, "__esModule", { value: !0 }), Et.Quad = void 0;
  let t = class {
    constructor(o, s, a, n) {
      this.termType = "Quad", this.value = "", this.subject = o, this.predicate = s, this.object = a, this.graph = n;
    }
    equals(o) {
      return !!o && (o.termType === "Quad" || !o.termType) && this.subject.equals(o.subject) && this.predicate.equals(o.predicate) && this.object.equals(o.object) && this.graph.equals(o.graph);
    }
  };
  return Et.Quad = t, Et;
}
var _t = {}, Me;
function Ke() {
  if (Me) return _t;
  Me = 1, Object.defineProperty(_t, "__esModule", { value: !0 }), _t.Variable = void 0;
  let t = class {
    constructor(o) {
      this.termType = "Variable", this.value = o;
    }
    equals(o) {
      return !!o && o.termType === "Variable" && o.value === this.value;
    }
  };
  return _t.Variable = t, _t;
}
var je;
function Hi() {
  if (je) return mt;
  je = 1, Object.defineProperty(mt, "__esModule", { value: !0 }), mt.DataFactory = void 0;
  const t = We(), c = Qe(), o = ze(), s = ie(), a = Ye(), n = Ke();
  let d = 0, f = class {
    constructor(i) {
      this.blankNodeCounter = 0, i = i || {}, this.blankNodePrefix = i.blankNodePrefix || `df_${d++}_`;
    }
    /**
     * @param value The IRI for the named node.
     * @return A new instance of NamedNode.
     * @see NamedNode
     */
    namedNode(i) {
      return new s.NamedNode(i);
    }
    /**
     * @param value The optional blank node identifier.
     * @return A new instance of BlankNode.
     *         If the `value` parameter is undefined a new identifier
     *         for the blank node is generated for each call.
     * @see BlankNode
     */
    blankNode(i) {
      return new t.BlankNode(i || `${this.blankNodePrefix}${this.blankNodeCounter++}`);
    }
    /**
     * @param value              The literal value.
     * @param languageOrDatatype The optional language or datatype.
     *                           If `languageOrDatatype` is a NamedNode,
     *                           then it is used for the value of `NamedNode.datatype`.
     *                           Otherwise `languageOrDatatype` is used for the value
     *                           of `NamedNode.language`.
     * @return A new instance of Literal.
     * @see Literal
     */
    literal(i, u) {
      return new o.Literal(i, u);
    }
    /**
     * This method is optional.
     * @param value The variable name
     * @return A new instance of Variable.
     * @see Variable
     */
    variable(i) {
      return new n.Variable(i);
    }
    /**
     * @return An instance of DefaultGraph.
     */
    defaultGraph() {
      return c.DefaultGraph.INSTANCE;
    }
    /**
     * @param subject   The quad subject term.
     * @param predicate The quad predicate term.
     * @param object    The quad object term.
     * @param graph     The quad graph term.
     * @return A new instance of Quad.
     * @see Quad
     */
    quad(i, u, r, x) {
      return new a.Quad(i, u, r, x || this.defaultGraph());
    }
    /**
     * Create a deep copy of the given term using this data factory.
     * @param original An RDF term.
     * @return A deep copy of the given term.
     */
    fromTerm(i) {
      switch (i.termType) {
        case "NamedNode":
          return this.namedNode(i.value);
        case "BlankNode":
          return this.blankNode(i.value);
        case "Literal":
          return i.language ? this.literal(i.value, i.language) : i.datatype.equals(o.Literal.XSD_STRING) ? this.literal(i.value) : this.literal(i.value, this.fromTerm(i.datatype));
        case "Variable":
          return this.variable(i.value);
        case "DefaultGraph":
          return this.defaultGraph();
        case "Quad":
          return this.quad(this.fromTerm(i.subject), this.fromTerm(i.predicate), this.fromTerm(i.object), this.fromTerm(i.graph));
      }
    }
    /**
     * Create a deep copy of the given quad using this data factory.
     * @param original An RDF quad.
     * @return A deep copy of the given quad.
     */
    fromQuad(i) {
      return this.fromTerm(i);
    }
    /**
     * Reset the internal blank node counter.
     */
    resetBlankNodeCounter() {
      this.blankNodeCounter = 0;
    }
  };
  return mt.DataFactory = f, mt;
}
var ke;
function Xi() {
  return ke || (ke = 1, (function(t) {
    var c = z && z.__createBinding || (Object.create ? (function(s, a, n, d) {
      d === void 0 && (d = n);
      var f = Object.getOwnPropertyDescriptor(a, n);
      (!f || ("get" in f ? !a.__esModule : f.writable || f.configurable)) && (f = { enumerable: !0, get: function() {
        return a[n];
      } }), Object.defineProperty(s, d, f);
    }) : (function(s, a, n, d) {
      d === void 0 && (d = n), s[d] = a[n];
    })), o = z && z.__exportStar || function(s, a) {
      for (var n in s) n !== "default" && !Object.prototype.hasOwnProperty.call(a, n) && c(a, s, n);
    };
    Object.defineProperty(t, "__esModule", { value: !0 }), o(We(), t), o(Hi(), t), o(Qe(), t), o(ze(), t), o(ie(), t), o(Ye(), t), o(Ke(), t);
  })(z)), z;
}
var Y = {}, Ut = {}, Ie;
function Vi() {
  return Ie || (Ie = 1, (function(t) {
    Object.defineProperty(t, "__esModule", { value: !0 }), t.validateIri = t.IriValidationStrategy = void 0;
    function c() {
      const f = "[!$&'()*+,;=]", F = "%[a-fA-F0-9]{2}", i = "([0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5])", u = `${i}\\.${i}\\.${i}\\.${i}`, r = "[a-fA-F0-9]{1,4}", x = `(${r}:${r}|${u})`, _ = `((${r}:){6}${x}|::(${r}:){5}${x}|(${r})?::(${r}:){4}${x}|((${r}:){0,1}${r})?::(${r}:){3}${x}|((${r}:){0,2}${r})?::(${r}:){2}${x}|((${r}:){0,3}${r})?::${r}:${x}|((${r}:){0,4}${r})?::${x}|((${r}:){0,5}${r})?::${r}|((${r}:){0,6}${r})?::)`, p = `v[a-fA-F0-9]+\\.(${f}|${f}|":)+`, C = `\\[(${_}|${p})\\]`, S = "[0-9]*", m = "[a-zA-Z][a-zA-Z0-9+\\-.]*", E = "[-󰀀-󿿽􀀀-􏿽]", v = "[a-zA-Z0-9\\-._~ -퟿豈-﷏ﷰ-￯𐀀-🿽𠀀-𯿽𰀀-𿿽񀀀-񏿽񐀀-񟿽񠀀-񯿽񰀀-񿿽򀀀-򏿽򐀀-򟿽򠀀-򯿽򰀀-򿿽󀀀-󏿽󐀀-󟿽󡀀-󯿽]", g = `(${v}|${F}|${f}|[:@])*`, A = `(${g}|[\\/?])*`, $ = `(${g}|${E}|[\\/?])*`, I = `(${g})+`, P = `(${g})*`, K = "", H = `${I}(\\/${P})*`, lt = `\\/(${I}(\\/${P})*)?`, $t = `(\\/${P})*`, L = `(${v}|${F}|${f})*`, Z = `(${C}|${u}|${L})`, ut = `(\\/\\/${`(${`(${v}|${F}|${f}|:)*`}@)?${Z}(:${S})?`}${$t}|${lt}|${H}|${K})`, Ot = `^${m}:${ut}(\\?${$})?(#${A})?$`;
      return new RegExp(Ot, "u");
    }
    const o = c(), s = /^[A-Za-z][\d+-.A-Za-z]*:[^\u0000-\u0020"<>\\^`{|}]*$/u;
    var a;
    (function(d) {
      d.Strict = "strict", d.Pragmatic = "pragmatic", d.None = "none";
    })(a = t.IriValidationStrategy || (t.IriValidationStrategy = {}));
    function n(d, f = a.Strict) {
      switch (f) {
        case a.Strict:
          return o.test(d) ? void 0 : new Error(`Invalid IRI according to RFC 3987: '${d}'`);
        case a.Pragmatic:
          return s.test(d) ? void 0 : new Error(`Invalid IRI according to RDF Turtle: '${d}'`);
        case a.None:
          return;
        default:
          return new Error(`Not supported validation strategy "${f}"`);
      }
    }
    t.validateIri = n;
  })(Ut)), Ut;
}
var qe;
function Gi() {
  return qe || (qe = 1, (function(t) {
    var c = Y && Y.__createBinding || (Object.create ? (function(s, a, n, d) {
      d === void 0 && (d = n);
      var f = Object.getOwnPropertyDescriptor(a, n);
      (!f || ("get" in f ? !a.__esModule : f.writable || f.configurable)) && (f = { enumerable: !0, get: function() {
        return a[n];
      } }), Object.defineProperty(s, d, f);
    }) : (function(s, a, n, d) {
      d === void 0 && (d = n), s[d] = a[n];
    })), o = Y && Y.__exportStar || function(s, a) {
      for (var n in s) n !== "default" && !Object.prototype.hasOwnProperty.call(a, n) && c(a, s, n);
    };
    Object.defineProperty(t, "__esModule", { value: !0 }), o(Vi(), t);
  })(Y)), Y;
}
var Be;
function Ui() {
  if (Be) return U;
  Be = 1, Object.defineProperty(U, "__esModule", { value: !0 }), U.ParseType = U.RdfXmlParser = void 0;
  const t = Mi(), c = qi(), o = $i(), s = /* @__PURE__ */ Bi(), a = Xi(), n = Gi();
  let d = class R extends o.Transform {
    constructor(i) {
      super({ readableObjectMode: !0 }), this.activeTagStack = [], this.nodeIds = {}, i && (Object.assign(this, i), this.options = i), this.dataFactory || (this.dataFactory = new a.DataFactory()), this.baseIRI || (this.baseIRI = ""), this.defaultGraph || (this.defaultGraph = this.dataFactory.defaultGraph()), this.validateUri !== !1 && (this.validateUri = !0), this.iriValidationStrategy || (this.iriValidationStrategy = this.validateUri ? n.IriValidationStrategy.Pragmatic : n.IriValidationStrategy.None), this.saxParser = new c.SaxesParser({ xmlns: !0, position: this.trackPosition }), this.attachSaxListeners();
    }
    /**
     * Parses the given text stream into a quad stream.
     * @param {NodeJS.EventEmitter} stream A text stream.
     * @return {RDF.Stream} A quad stream.
     */
    import(i) {
      const u = new o.PassThrough({ readableObjectMode: !0 });
      i.on("error", (x) => r.emit("error", x)), i.on("data", (x) => u.push(x)), i.on("end", () => u.push(null));
      const r = u.pipe(new R(this.options));
      return r;
    }
    _transform(i, u, r) {
      try {
        this.saxParser.write(i);
      } catch (x) {
        return r(x);
      }
      r();
    }
    /**
     * Create a new parse error instance.
     * @param {string} message An error message.
     * @return {Error} An error instance.
     */
    newParseError(i) {
      return new s.ParseError(this, i);
    }
    /**
     * Convert the given value to a IRI by taking into account the baseIRI.
     *
     * This will follow the RDF/XML spec for converting values with baseIRIs to a IRI.
     *
     * @param {string} value The value to convert to an IRI.
     * @param {IActiveTag} activeTag The active tag.
     * @return {NamedNode} an IRI.
     */
    valueToUri(i, u) {
      return this.uriToNamedNode((0, t.resolve)(i, u.baseIRI));
    }
    /**
     * Convert the given value URI string to a named node.
     *
     * This throw an error if the URI is invalid.
     *
     * @param {string} uri A URI string.
     * @return {NamedNode} a named node.
     */
    uriToNamedNode(i) {
      const u = (0, n.validateIri)(i, this.iriValidationStrategy);
      if (u instanceof Error)
        throw this.newParseError(u.message);
      return this.dataFactory.namedNode(i);
    }
    /**
     * Validate the given value as an NCName: https://www.w3.org/TR/xml-names/#NT-NCName
     * If it is invalid, an error will thrown emitted.
     * @param {string} value A value.
     */
    validateNcname(i) {
      if (!R.NCNAME_MATCHER.test(i))
        throw this.newParseError(`Not a valid NCName: ${i}`);
    }
    attachSaxListeners() {
      this.saxParser.on("error", (i) => this.emit("error", i)), this.saxParser.on("opentag", this.onTag.bind(this)), this.saxParser.on("text", this.onText.bind(this)), this.saxParser.on("cdata", this.onText.bind(this)), this.saxParser.on("closetag", this.onCloseTag.bind(this)), this.saxParser.on("doctype", this.onDoctype.bind(this));
    }
    /**
     * Handle the given tag.
     * @param {SaxesTagNS} tag A SAX tag.
     */
    onTag(i) {
      const u = this.activeTagStack.length ? this.activeTagStack[this.activeTagStack.length - 1] : null;
      let r = f.RESOURCE;
      if (u && (u.hadChildren = !0, r = u.childrenParseType), u && u.childrenStringTags) {
        const _ = i.name;
        let p = "";
        for (const w in i.attributes)
          p += ` ${w}="${i.attributes[w].value}"`;
        const S = `<${`${_}${p}`}>`;
        u.childrenStringTags.push(S);
        const m = { childrenStringTags: u.childrenStringTags };
        m.childrenStringEmitClosingTag = `</${_}>`, this.activeTagStack.push(m);
        return;
      }
      const x = {};
      u ? (x.language = u.language, x.baseIRI = u.baseIRI) : x.baseIRI = this.baseIRI, this.activeTagStack.push(x), r === f.RESOURCE ? this.onTagResource(i, x, u, !u) : this.onTagProperty(i, x, u);
    }
    /**
     * Handle the given node element in resource-mode.
     * @param {SaxesTagNS} tag A SAX tag.
     * @param {IActiveTag} activeTag The currently active tag.
     * @param {IActiveTag} parentTag The parent tag or null.
     * @param {boolean} rootTag If we are currently processing the root tag.
     */
    onTagResource(i, u, r, x) {
      u.childrenParseType = f.PROPERTY;
      let _ = !0;
      if (i.uri === R.RDF) {
        if (!x && R.FORBIDDEN_NODE_ELEMENTS.indexOf(i.local) >= 0)
          throw this.newParseError(`Illegal node element name: ${i.local}`);
        switch (i.local) {
          case "RDF":
            u.childrenParseType = f.RESOURCE;
          case "Description":
            _ = !1;
        }
      }
      const p = [], C = [];
      let S = null, m = !1, w = !1, E = null;
      for (const T in i.attributes) {
        const D = i.attributes[T];
        if (r && D.uri === R.RDF)
          switch (D.local) {
            case "about":
              if (S)
                throw this.newParseError(`Only one of rdf:about, rdf:nodeID and rdf:ID can be present, while ${D.value} and ${S} where found.`);
              S = D.value;
              continue;
            case "ID":
              if (S)
                throw this.newParseError(`Only one of rdf:about, rdf:nodeID and rdf:ID can be present, while ${D.value} and ${S} where found.`);
              this.validateNcname(D.value), S = "#" + D.value, m = !0;
              continue;
            case "nodeID":
              if (S)
                throw this.newParseError(`Only one of rdf:about, rdf:nodeID and rdf:ID can be present, while ${D.value} and ${S} where found.`);
              this.validateNcname(D.value), S = D.value, w = !0;
              continue;
            case "bagID":
              throw this.newParseError("rdf:bagID is not supported.");
            case "type":
              E = D.value;
              continue;
            case "aboutEach":
              throw this.newParseError("rdf:aboutEach is not supported.");
            case "aboutEachPrefix":
              throw this.newParseError("rdf:aboutEachPrefix is not supported.");
            case "li":
              throw this.newParseError("rdf:li on node elements are not supported.");
          }
        else if (D.uri === R.XML) {
          if (D.local === "lang") {
            u.language = D.value === "" ? null : D.value.toLowerCase();
            continue;
          } else if (D.local === "base") {
            u.baseIRI = (0, t.resolve)(D.value, u.baseIRI);
            continue;
          }
        }
        D.prefix !== "xml" && D.prefix !== "xmlns" && (D.prefix !== "" || D.local !== "xmlns") && D.uri && (p.push(this.uriToNamedNode(D.uri + D.local)), C.push(D.value));
      }
      if (S !== null && (u.subject = w ? this.dataFactory.blankNode(S) : this.valueToUri(S, u), m && this.claimNodeId(u.subject)), u.subject || (u.subject = this.dataFactory.blankNode()), _) {
        const T = this.uriToNamedNode(i.uri + i.local);
        this.emitTriple(u.subject, this.dataFactory.namedNode(R.RDF + "type"), T, r ? r.reifiedStatementId : null);
      }
      if (r) {
        if (r.predicate)
          if (r.childrenCollectionSubject) {
            const T = this.dataFactory.blankNode();
            this.emitTriple(r.childrenCollectionSubject, r.childrenCollectionPredicate, T, r.reifiedStatementId), this.emitTriple(T, this.dataFactory.namedNode(R.RDF + "first"), u.subject, u.reifiedStatementId), r.childrenCollectionSubject = T, r.childrenCollectionPredicate = this.dataFactory.namedNode(R.RDF + "rest");
          } else {
            this.emitTriple(r.subject, r.predicate, u.subject, r.reifiedStatementId);
            for (let T = 0; T < r.predicateSubPredicates.length; T++)
              this.emitTriple(u.subject, r.predicateSubPredicates[T], r.predicateSubObjects[T], null);
            r.predicateSubPredicates = [], r.predicateSubObjects = [], r.predicateEmitted = !0;
          }
        for (let T = 0; T < p.length; T++) {
          const D = this.dataFactory.literal(C[T], u.datatype || u.language);
          this.emitTriple(u.subject, p[T], D, r.reifiedStatementId);
        }
        E && this.emitTriple(u.subject, this.dataFactory.namedNode(R.RDF + "type"), this.uriToNamedNode(E), null);
      }
    }
    /**
     * Handle the given property element in property-mode.
     * @param {SaxesTagNS} tag A SAX tag.
     * @param {IActiveTag} activeTag The currently active tag.
     * @param {IActiveTag} parentTag The parent tag or null.
     */
    onTagProperty(i, u, r) {
      if (u.childrenParseType = f.RESOURCE, u.subject = r.subject, i.uri === R.RDF && i.local === "li" ? (r.listItemCounter || (r.listItemCounter = 1), u.predicate = this.uriToNamedNode(i.uri + "_" + r.listItemCounter++)) : u.predicate = this.uriToNamedNode(i.uri + i.local), i.uri === R.RDF && R.FORBIDDEN_PROPERTY_ELEMENTS.indexOf(i.local) >= 0)
        throw this.newParseError(`Illegal property element name: ${i.local}`);
      u.predicateSubPredicates = [], u.predicateSubObjects = [];
      let x = !1, _ = !1, p = null, C = !0;
      const S = [], m = [];
      for (const w in i.attributes) {
        const E = i.attributes[w];
        if (E.uri === R.RDF)
          switch (E.local) {
            case "resource":
              if (p)
                throw this.newParseError(`Found both rdf:resource (${E.value}) and rdf:nodeID (${p}).`);
              if (x)
                throw this.newParseError(`rdf:parseType is not allowed on property elements with rdf:resource (${E.value})`);
              u.hadChildren = !0, p = E.value, C = !1;
              continue;
            case "datatype":
              if (_)
                throw this.newParseError(`Found both non-rdf:* property attributes and rdf:datatype (${E.value}).`);
              if (x)
                throw this.newParseError(`rdf:parseType is not allowed on property elements with rdf:datatype (${E.value})`);
              u.datatype = this.valueToUri(E.value, u);
              continue;
            case "nodeID":
              if (_)
                throw this.newParseError(`Found both non-rdf:* property attributes and rdf:nodeID (${E.value}).`);
              if (u.hadChildren)
                throw this.newParseError(`Found both rdf:resource and rdf:nodeID (${E.value}).`);
              if (x)
                throw this.newParseError(`rdf:parseType is not allowed on property elements with rdf:nodeID (${E.value})`);
              this.validateNcname(E.value), u.hadChildren = !0, p = E.value, C = !0;
              continue;
            case "bagID":
              throw this.newParseError("rdf:bagID is not supported.");
            case "parseType":
              if (_)
                throw this.newParseError("rdf:parseType is not allowed when non-rdf:* property attributes are present");
              if (u.datatype)
                throw this.newParseError(`rdf:parseType is not allowed on property elements with rdf:datatype (${u.datatype.value})`);
              if (p)
                throw this.newParseError(`rdf:parseType is not allowed on property elements with rdf:nodeID or rdf:resource (${p})`);
              if (E.value === "Resource") {
                x = !0, u.childrenParseType = f.PROPERTY;
                const T = this.dataFactory.blankNode();
                this.emitTriple(u.subject, u.predicate, T, u.reifiedStatementId), u.subject = T, u.predicate = null;
              } else E.value === "Collection" ? (x = !0, u.hadChildren = !0, u.childrenCollectionSubject = u.subject, u.childrenCollectionPredicate = u.predicate, C = !1) : E.value === "Literal" && (x = !0, u.childrenTagsToString = !0, u.childrenStringTags = []);
              continue;
            case "ID":
              this.validateNcname(E.value), u.reifiedStatementId = this.valueToUri("#" + E.value, u), this.claimNodeId(u.reifiedStatementId);
              continue;
          }
        else if (E.uri === R.XML && E.local === "lang") {
          u.language = E.value === "" ? null : E.value.toLowerCase();
          continue;
        }
        if (E.prefix !== "xml" && E.prefix !== "xmlns" && (E.prefix !== "" || E.local !== "xmlns") && E.uri) {
          if (x || u.datatype)
            throw this.newParseError(`Found illegal rdf:* properties on property element with attribute: ${E.value}`);
          u.hadChildren = !0, _ = !0, S.push(this.uriToNamedNode(E.uri + E.local)), m.push(this.dataFactory.literal(E.value, u.datatype || u.language));
        }
      }
      if (p !== null) {
        const w = u.subject;
        u.subject = C ? this.dataFactory.blankNode(p) : this.valueToUri(p, u), this.emitTriple(w, u.predicate, u.subject, u.reifiedStatementId);
        for (let E = 0; E < S.length; E++)
          this.emitTriple(u.subject, S[E], m[E], null);
        u.predicateEmitted = !0;
      } else C && (u.predicateSubPredicates = S, u.predicateSubObjects = m, u.predicateEmitted = !1);
    }
    /**
     * Emit the given triple to the stream.
     * @param {Term} subject A subject term.
     * @param {Term} predicate A predicate term.
     * @param {Term} object An object term.
     * @param {Term} statementId An optional resource that identifies the triple.
     *                           If truthy, then the given triple will also be emitted reified.
     */
    emitTriple(i, u, r, x) {
      this.push(this.dataFactory.quad(i, u, r, this.defaultGraph)), x && (this.push(this.dataFactory.quad(x, this.dataFactory.namedNode(R.RDF + "type"), this.dataFactory.namedNode(R.RDF + "Statement"), this.defaultGraph)), this.push(this.dataFactory.quad(x, this.dataFactory.namedNode(R.RDF + "subject"), i, this.defaultGraph)), this.push(this.dataFactory.quad(x, this.dataFactory.namedNode(R.RDF + "predicate"), u, this.defaultGraph)), this.push(this.dataFactory.quad(x, this.dataFactory.namedNode(R.RDF + "object"), r, this.defaultGraph)));
    }
    /**
     * Register the given term as a node ID.
     * If one was already registered, this will emit an error.
     *
     * This is used to check duplicate occurrences of rdf:ID in scope of the baseIRI.
     * @param {Term} term An RDF term.
     */
    claimNodeId(i) {
      if (!this.allowDuplicateRdfIds) {
        if (this.nodeIds[i.value])
          throw this.newParseError(`Found multiple occurrences of rdf:ID='${i.value}'.`);
        this.nodeIds[i.value] = !0;
      }
    }
    /**
     * Handle the given text string.
     * @param {string} text A parsed text string.
     */
    onText(i) {
      const u = this.activeTagStack.length ? this.activeTagStack[this.activeTagStack.length - 1] : null;
      u && (u.childrenStringTags ? u.childrenStringTags.push(i) : u.predicate && (u.text = i));
    }
    /**
     * Handle the closing of the last tag.
     */
    onCloseTag() {
      const i = this.activeTagStack.pop();
      if (i.childrenStringEmitClosingTag && i.childrenStringTags.push(i.childrenStringEmitClosingTag), i.childrenTagsToString && (i.datatype = this.dataFactory.namedNode(R.RDF + "XMLLiteral"), i.text = i.childrenStringTags.join(""), i.hadChildren = !1), i.childrenCollectionSubject)
        this.emitTriple(i.childrenCollectionSubject, i.childrenCollectionPredicate, this.dataFactory.namedNode(R.RDF + "nil"), i.reifiedStatementId);
      else if (i.predicate) {
        if (!i.hadChildren && i.childrenParseType !== f.PROPERTY)
          this.emitTriple(i.subject, i.predicate, this.dataFactory.literal(i.text || "", i.datatype || i.language), i.reifiedStatementId);
        else if (!i.predicateEmitted) {
          const u = this.dataFactory.blankNode();
          this.emitTriple(i.subject, i.predicate, u, i.reifiedStatementId);
          for (let r = 0; r < i.predicateSubPredicates.length; r++)
            this.emitTriple(u, i.predicateSubPredicates[r], i.predicateSubObjects[r], null);
        }
      }
    }
    /**
     * Fetch local DOCTYPE ENTITY's and make the parser recognise them.
     * @param {string} doctype The read doctype.
     */
    onDoctype(i) {
      i.replace(/<!ENTITY\s+([^\s]+)\s+["']([^"']+)["']\s*>/g, (u, r, x) => (this.saxParser.ENTITIES[r] = x, ""));
    }
  };
  U.RdfXmlParser = d, d.MIME_TYPE = "application/rdf+xml", d.RDF = "http://www.w3.org/1999/02/22-rdf-syntax-ns#", d.XML = "http://www.w3.org/XML/1998/namespace", d.FORBIDDEN_NODE_ELEMENTS = [
    "RDF",
    "ID",
    "about",
    "bagID",
    "parseType",
    "resource",
    "nodeID",
    "li",
    "aboutEach",
    "aboutEachPrefix"
  ], d.FORBIDDEN_PROPERTY_ELEMENTS = [
    "Description",
    "RDF",
    "ID",
    "about",
    "bagID",
    "parseType",
    "resource",
    "nodeID",
    "aboutEach",
    "aboutEachPrefix"
  ], d.NCNAME_MATCHER = /^([A-Za-z\xC0-\xD6\xD8-\xF6\u{F8}-\u{2FF}\u{370}-\u{37D}\u{37F}-\u{1FFF}\u{200C}-\u{200D}\u{2070}-\u{218F}\u{2C00}-\u{2FEF}\u{3001}-\u{D7FF}\u{F900}-\u{FDCF}\u{FDF0}-\u{FFFD}\u{10000}-\u{EFFFF}_])([A-Za-z\xC0-\xD6\xD8-\xF6\u{F8}-\u{2FF}\u{370}-\u{37D}\u{37F}-\u{1FFF}\u{200C}-\u{200D}\u{2070}-\u{218F}\u{2C00}-\u{2FEF}\u{3001}-\u{D7FF}\u{F900}-\u{FDCF}\u{FDF0}-\u{FFFD}\u{10000}-\u{EFFFF}_\-.0-9#xB7\u{0300}-\u{036F}\u{203F}-\u{2040}])*$/u;
  var f;
  return (function(F) {
    F[F.RESOURCE = 0] = "RESOURCE", F[F.PROPERTY = 1] = "PROPERTY";
  })(f || (U.ParseType = f = {})), U;
}
var He;
function Wi() {
  return He || (He = 1, (function(t) {
    var c = G && G.__createBinding || (Object.create ? (function(s, a, n, d) {
      d === void 0 && (d = n);
      var f = Object.getOwnPropertyDescriptor(a, n);
      (!f || ("get" in f ? !a.__esModule : f.writable || f.configurable)) && (f = { enumerable: !0, get: function() {
        return a[n];
      } }), Object.defineProperty(s, d, f);
    }) : (function(s, a, n, d) {
      d === void 0 && (d = n), s[d] = a[n];
    })), o = G && G.__exportStar || function(s, a) {
      for (var n in s) n !== "default" && !Object.prototype.hasOwnProperty.call(a, n) && c(a, s, n);
    };
    Object.defineProperty(t, "__esModule", { value: !0 }), o(/* @__PURE__ */ Ui(), t);
  })(G)), G;
}
var Qi = /* @__PURE__ */ Wi();
const zi = async (t, c) => {
  const o = new AbortController(), s = setTimeout(() => o.abort(), c);
  try {
    const a = await fetch(t, {
      headers: { Accept: "application/json" },
      signal: o.signal
    });
    if (!a.ok)
      throw new Error(`HTTP error ${a.status} loading context ${t}`);
    return await a.json();
  } finally {
    clearTimeout(s);
  }
}, Yi = (t) => {
  const c = (s, a) => {
    if (!s || !Object.keys(s).length)
      return a;
    const n = { ...s };
    for (const [d, f] of Object.entries(a))
      n[d] = f;
    return n;
  };
  if (!t.length)
    return {};
  if (t.length === 1)
    return t[0];
  let o = t[0];
  for (let s = 1; s < t.length; s++)
    o = c(o, t[s]);
  return o;
}, wt = /* @__PURE__ */ new Map(), Ki = (t, c) => {
  try {
    return new URL(t, c).toString();
  } catch {
    return t;
  }
};
async function se(t, c = {}) {
  const { requestTimeout: o = 1e4 } = c, s = async (n, d, f) => {
    for (const [F, i] of Object.entries(n))
      if (F === "@context") {
        const u = await a(i, d, f);
        n[F] = u.length === 1 ? u[0] : u;
      } else typeof i == "object" && i !== null && await s(i, d, f);
  }, a = async (n, d, f) => {
    if (n === void 0)
      return [];
    if (n === null)
      return [null];
    if (Array.isArray(n))
      return (await Promise.all(n.map((u) => a(u, d, f)))).flat();
    if (typeof n == "object")
      return await s(n, d, f), [n];
    const F = Ki(n, f);
    if (d != null && d.includes(F))
      throw new Error("Circular dependencies found: " + d.join(" -> ") + " -> " + F);
    const i = [...d ?? [], F];
    if (!wt.has(F)) {
      const u = zi(F, o).then(async (r) => (await a(r["@context"], i, F)).map((_) => {
        if (!_)
          return _;
        const { "@base": p, ...C } = _;
        return C;
      }));
      u.catch(() => wt.delete(F)), wt.set(F, u);
    }
    return wt.get(F);
  };
  return a(t, void 0, c.baseUrl);
}
async function Ze(t, c = {}) {
  const o = typeof t == "object" && t !== null && "@context" in t ? t["@context"] : t, s = await se(o, c);
  return Yi(s.map((a) => a ?? {}));
}
var Zi = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  loadContext: Ze,
  loadContextEntries: se
});
const ot = (t) => (c) => `${t}${c}`, Je = ot("http://www.w3.org/2004/02/skos/core#"), ti = ot("http://www.w3.org/2000/01/rdf-schema#"), ei = ot("http://purl.org/dc/terms/"), ii = ot("http://purl.org/dc/elements/1.1/"), Ji = ot("https://schema.org/"), ts = ot("http://xmlns.com/foaf/0.1/"), es = [
  Je("prefLabel"),
  ei("title"),
  ii("title"),
  Ji("name"),
  ts("name"),
  ti("label")
], is = [
  Je("definition"),
  ei("description"),
  ii("description"),
  ti("comment")
];
let Zt = 0;
const at = [];
function Xe() {
  for (; at.length && Zt < at[0].limit; )
    Zt++, at.shift().start();
}
async function ss(t, { limit: c, timeout: o, priority: s = !1 }) {
  await new Promise((d) => {
    const f = s ? at.findIndex((F) => !F.priority) : -1;
    at.splice(f < 0 ? at.length : f, 0, { limit: Math.max(1, c), priority: s, start: d }), Xe();
  });
  const a = new AbortController(), n = setTimeout(() => a.abort(), o);
  try {
    return await t(a.signal);
  } finally {
    clearTimeout(n), Zt--, Xe();
  }
}
const rs = 500, At = {};
let Jt = 0, Wt = !1;
function si() {
  Wt || (Wt = !0, setTimeout(() => {
    Wt = !1, Jt || Object.values(At).forEach((t) => t.send());
  }, 0));
}
async function as(t) {
  Jt++;
  try {
    return await t();
  } finally {
    Jt--, si();
  }
}
const ns = (t) => /^[a-z][a-z0-9+.-]*:[^\u0000- <>"{}|^`\\]*$/i.test(t);
function os(t, c) {
  const o = [];
  let s;
  const a = new Promise((f) => s = f), n = {
    uris: o,
    result: a,
    send() {
      clearTimeout(d), delete At[t], s(c(`DESCRIBE ${o.map((f) => `<${f}>`).join(" ")}`));
    }
  }, d = setTimeout(n.send, rs);
  return n;
}
function ls(t, c, o, s) {
  var a;
  const n = (a = At[t]) !== null && a !== void 0 ? a : At[t] = os(t, s);
  return n.uris.push(c), n.uris.length >= o ? n.send() : si(), n.result;
}
const re = {
  labelPredicates: es,
  descriptionPredicates: is,
  maxConcurrentRequests: 6,
  sparqlBatchSize: 50,
  requestTimeout: 1e4
}, Qt = {}, zt = {}, us = /* @__PURE__ */ new Set([
  "text/turtle",
  "text/n3",
  "application/n-triples",
  "application/n-quads",
  "application/trig",
  "text/anot+turtle"
]), cs = [
  "text/turtle",
  "application/n-triples",
  "application/n-quads",
  "application/trig",
  "application/ld+json",
  "application/rdf+xml"
].join(", ");
function hs() {
  var t;
  if (typeof navigator < "u" && (!((t = navigator.languages) === null || t === void 0) && t.length))
    return Array.from(navigator.languages);
  try {
    return [Intl.DateTimeFormat().resolvedOptions().locale];
  } catch {
    return [];
  }
}
function te(t, c, o, s = hs()) {
  const a = De.namedNode(c);
  for (const n of o) {
    const d = t.getQuads(a, De.namedNode(n), null, null).filter((i) => i.object.termType === "Literal");
    if (!d.length)
      continue;
    for (const i of s) {
      const u = i.split("-")[0].toLowerCase(), r = d.find((x) => {
        var _;
        const p = (_ = x.object.language) === null || _ === void 0 ? void 0 : _.toLowerCase();
        return p === i.toLowerCase() || (p == null ? void 0 : p.split("-")[0]) === u;
      });
      if (r)
        return r.object.value;
    }
    const f = d.find((i) => !i.object.language);
    if (f)
      return f.object.value;
    const F = d.find((i) => {
      var u;
      return ((u = i.object.language) === null || u === void 0 ? void 0 : u.toLowerCase()) === "en";
    });
    return (F ?? d[0]).object.value;
  }
  return null;
}
function ri(t, c, o) {
  const s = new Ue(), a = o === "text/anot+turtle" ? "text/turtle" : o, n = new Oi({ baseIRI: c, format: a });
  return new Promise((d, f) => {
    n.parse(t, (F, i) => {
      if (F)
        return f(F);
      i ? s.addQuad(i) : d(s);
    });
  });
}
async function ds(t, c) {
  var o;
  const s = await import("./jsonld-9GXwAQym.js").then((f) => f.j), a = (o = s.default) !== null && o !== void 0 ? o : s;
  if (!(a != null && a.toRDF))
    throw new Error("jsonld peer dependency is not available");
  const n = JSON.parse(t), d = await a.toRDF(n, { format: "application/n-quads", base: c });
  return ri(d, c, "application/n-quads");
}
async function fs(t, c) {
  const o = new Ue();
  return new Promise((s, a) => {
    const n = new Qi.RdfXmlParser({ baseIRI: c });
    n.on("data", (d) => o.addQuad(d)), n.on("error", a), n.on("end", () => s(o)), n.write(t), n.end();
  });
}
const Rt = (t) => t ? Array.isArray(t) ? t : [t] : [], ai = async (t, c, o, s, a = !1) => {
  try {
    const n = await ss(async (F) => {
      var i;
      const u = await fetch(t, { ...c, signal: F });
      return u.ok ? {
        contentType: ((i = u.headers.get("content-type")) === null || i === void 0 ? void 0 : i.split(";")[0].trim()) || "text/turtle",
        text: await u.text()
      } : null;
    }, { limit: s.maxConcurrentRequests, timeout: s.requestTimeout, priority: a });
    if (!n)
      return null;
    const { contentType: d, text: f } = n;
    if (us.has(d))
      return await ri(f, o, d);
    if (d === "application/ld+json")
      return await ds(f, o);
    if (d === "application/rdf+xml")
      return await fs(f, o);
  } catch {
  }
  return null;
}, Yt = (t, c, o = t) => (t in zt || (zt[t] = ai(t, { headers: { Accept: cs } }, o, c)), zt[t]), ni = (t) => typeof location < "u" && location.protocol === "https:" && t.startsWith("http://") ? "https://" + t.slice(7) : null, Tt = async (t, c, o) => {
  const s = await t;
  if (!s)
    return null;
  const a = ni(c);
  for (const n of a ? [c, a] : [c]) {
    const d = te(s, n, o.labelPredicates);
    if (d)
      return { uri: c, label: d, description: te(s, n, o.descriptionPredicates) };
  }
  return null;
}, ps = async (t, c) => {
  const o = t.includes("#") ? t.split("#")[0] : t;
  let s = null;
  if (/^https?:/i.test(t)) {
    const n = ni(o);
    n && (s = await Tt(Yt(n, c, o), t, c)), s || (s = await Tt(Yt(o, c), t, c));
  }
  const a = t.includes("#");
  for (const n of [...Rt(c.fallbackRainbowInstances), ...Rt(c.fallbackRainbowInstance)]) {
    if (s || a)
      break;
    const d = new URL(n);
    d.searchParams.set("uri", t), s = await Tt(Yt(d.toString(), c), t, c);
  }
  return s;
}, ms = (t, c) => (o) => ai(t, {
  method: "POST",
  headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "text/turtle, application/n-triples" },
  body: new URLSearchParams({ query: o }).toString()
}, t, c, !0), bs = async (t, c) => {
  let o = await as(() => ps(t, c));
  for (const s of [...Rt(c.fallbackSparqlEndpoints), ...Rt(c.fallbackSparqlEndpoint)]) {
    if (o || !ns(t))
      break;
    o = await Tt(ls(s, t, c.sparqlBatchSize, ms(s, c)), t, c);
  }
  if (!o)
    throw new Error(`No label data found for <${t}>`);
  return o;
};
async function oi(t, c = {}) {
  const o = { ...re, ...c };
  return t in Qt || (Qt[t] = bs(t, o)), Qt[t];
}
async function Fs(t) {
  const c = await fetch(t, {
    headers: {
      Accept: "application/ld+json, application/json;q=0.9, */*;q=0.1"
    }
  });
  if (!c.ok)
    throw new Error(`Could not load feature ${t}: ${c.status} - ${c.statusText}`);
  const o = await c.json(), s = await Ze(o, { baseUrl: c.url || t });
  return {
    feature: o,
    context: s
  };
}
var xs = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  defaultFetchResourceOptions: re,
  fetchResource: oi,
  findInStore: te,
  loadFeature: Fs
});
const li = (t, c) => Object.prototype.hasOwnProperty.call(t, c);
function rt(t, c) {
  return Array.isArray(c) ? c.reduce(rt, t) : c === null ? [] : typeof c == "object" ? [...t, c] : t;
}
function Es(t, c) {
  return t.reduce((o, s) => {
    if (!li(s, "@base"))
      return o;
    const a = s["@base"];
    if (a === null)
      return null;
    try {
      return new URL(a, o ?? void 0).toString();
    } catch {
      return null;
    }
  }, c);
}
function ui(t, c) {
  for (let o = t.length - 1; o >= 0; o--)
    if (li(t[o], c))
      return t[o][c];
}
function nt(t, c) {
  const o = ui(c, t);
  return typeof o == "string" ? { "@id": o } : o && typeof o == "object" ? o["@id"] === null ? null : o : o === null ? null : void 0;
}
function Ve(t, c) {
  var o;
  if (t.startsWith("@"))
    return t;
  const s = (o = nt(t, c)) === null || o === void 0 ? void 0 : o["@id"];
  return s != null && s.startsWith("@") ? s : null;
}
function Pt(t, c, o, s = /* @__PURE__ */ new Set()) {
  var a, n, d;
  if (t.startsWith("@"))
    return t;
  const f = (i) => Pt(i, c, { vocab: !0 }, s);
  if (o.vocab && !s.has(t)) {
    const i = nt(t, c);
    if (i === null)
      return null;
    const u = (a = i == null ? void 0 : i["@reverse"]) !== null && a !== void 0 ? a : i == null ? void 0 : i["@id"];
    if (u && u !== t)
      return s.add(t), f(u);
  }
  const F = t.indexOf(":");
  if (F > -1) {
    const i = t.substring(0, F), u = t.substring(F + 1);
    if (i === "_")
      return null;
    if (!u.startsWith("//") && !s.has(i) && nt(i, c)) {
      const r = Pt(i, c, { vocab: !0 }, new Set(s));
      if (r)
        return `${r}${u}`;
    }
    if (/^[a-z][a-z0-9+.-]*:/i.test(t))
      return t;
  }
  if (o.vocab) {
    const i = ui(c, "@vocab");
    if (i)
      return `${i.includes(":") ? i : (d = (n = nt(i, c)) === null || n === void 0 ? void 0 : n["@id"]) !== null && d !== void 0 ? d : i}${t}`;
  }
  if (o.base) {
    const i = Es(c, o.baseUrl);
    try {
      return i ? new URL(t, i).toString() : null;
    } catch {
      return null;
    }
  }
  return null;
}
const _s = {
  replaceElements: !0,
  ...re
}, gs = {
  propertiesField: "properties",
  maxDepth: 15,
  maxElements: 100
}, Ge = /* @__PURE__ */ new Set(["@id", "@type", "id", "type"]), Cs = "http://www.w3.org/1999/02/22-rdf-syntax-ns#type", vt = (t, c, o = `${c}s`) => `${t} ${t === 1 ? c : o}`, ae = (t) => t !== null && typeof t == "object" && !Array.isArray(t), Ds = (t) => {
  if (ae(t)) {
    const c = Object.keys(t);
    if (c.length === 1 && (c[0] === "@list" || c[0] === "@set"))
      return t[c[0]];
  }
  return t;
}, Ss = (t) => ae(t) && "@graph" in t && Object.keys(t).every((c) => c === "@graph" || c === "@context"), yt = (t, c, o) => {
  const s = document.createElement("span");
  return s.classList.add(c), s.textContent = o, t.appendChild(s), s;
}, ee = /* @__PURE__ */ new WeakMap();
function Ns(t, c, o = {}) {
  const { propertiesField: s, maxDepth: a, maxElements: n } = { ...gs, ...o }, d = (F, i, u, r = !1, x = []) => {
    const _ = Ds(i);
    if (Ss(_)) {
      const g = "@context" in _ ? [...x, _["@context"]] : x;
      d(F, _["@graph"], u, r, g);
      return;
    }
    if (ae(_) && "@value" in _) {
      d(F, _["@value"], u);
      for (const [g, A] of [["@language", "literal-language"], ["@type", "literal-datatype"]])
        g in _ && yt(F, A, String(_[g]));
      return;
    }
    if (_ === null || typeof _ != "object") {
      yt(F, "literal-value", "" + _);
      return;
    }
    const p = Array.isArray(_), C = p ? _.map((g, A) => [String(A), g]) : Object.entries(_).filter(([g]) => g !== "@context");
    if (p && !C.length)
      return;
    if (u > a && C.length) {
      yt(F, "truncated-value", p ? vt(C.length, "item") : vt(C.length, "property", "properties"));
      return;
    }
    const S = document.createElement("table");
    S.classList.add(p ? "array-table" : "object-table");
    const m = !p && "@context" in _ ? [...x, _["@context"]] : x;
    m.length && ee.set(S, m), r && !p && (S.innerHTML = "<thead><tr><th>Property</th><th>Value</th></tr></thead>");
    const w = document.createElement("tbody"), E = (g, ...A) => {
      const $ = document.createElement("td");
      return $.classList.add(...A), g.appendChild($), $;
    };
    let T = n - (p ? 0 : C.filter(([g]) => Ge.has(g)).length);
    const D = C.filter(([g]) => !p && Ge.has(g) || T-- > 0);
    for (const [g, A] of D) {
      const $ = document.createElement("tr");
      if (p)
        d(E($, "array-value", "array-entry"), A, u + 1);
      else {
        const I = E($, "object-property");
        I.setAttribute("data-property", g), I.textContent = g, d(E($, "object-value"), A, u + 1);
      }
      w.appendChild($);
    }
    const v = C.length - D.length;
    if (v) {
      const g = document.createElement("tr"), A = E(g, p ? "array-value" : "truncated-cell");
      p || (A.colSpan = 2), yt(A, "truncated-value", p ? vt(v, "more item") : vt(v, "more property", "more properties")), w.appendChild(g);
    }
    S.appendChild(w), F.appendChild(S);
  }, f = document.createElement("div");
  f.classList.add("object-properties"), c.appendChild(f), d(f, s ? t[s] : t, 1, !0);
}
async function ws(t, c, o = {}) {
  const s = { ..._s, ...o }, { baseUrl: a } = s, n = (p) => p.classList.contains("object-table") || ee.has(p), d = (p) => Array.from(p.children).flatMap((C) => n(C) ? [C] : d(C)), f = (p) => Array.from(p.children).flatMap((C) => C.classList.contains("literal-value") ? [C] : C.classList.contains("object-table") ? [] : f(C)), F = (p, C, S = !0) => {
    if (p.setAttribute("data-uri", C), p.classList.add("resource-loading"), oi(C, s).then((m) => {
      let w = p.querySelector(".resource-link") || p;
      m.label && (p.setAttribute("data-label", m.label), s.replaceElements && (w.textContent = m.label)), m.description && (p.setAttribute("data-description", m.description), s.replaceElements && (w.title = m.description)), p.classList.add("resource-resolved");
    }).catch((m) => {
      console.error(`Error resolving URI ${C}: ${m}`, { cause: m }), p.classList.add("resource-error");
    }).finally(() => {
      p.classList.remove("resource-loading");
    }), S) {
      const m = document.createElement("a");
      for (m.href = C, m.target = "_blank", m.classList.add("resource-link"); p.firstChild; )
        m.appendChild(p.firstChild);
      p.appendChild(m);
    }
  }, i = (p, C, S) => {
    for (const m of f(p)) {
      const w = Pt(m.textContent.trim(), C, { ...S, baseUrl: a });
      w && !w.startsWith("@") && F(m, w, s.replaceElements);
    }
  }, u = async (p, C) => {
    try {
      const S = JSON.parse(JSON.stringify(C));
      return (await se(S, { baseUrl: a, requestTimeout: s.requestTimeout })).reduce(rt, p);
    } catch (S) {
      return console.warn(`Error loading embedded context: ${S}`, { cause: S }), p;
    }
  }, r = async (p, C) => {
    var S;
    let m = C;
    for (const v of (S = ee.get(p)) !== null && S !== void 0 ? S : [])
      m = await u(m, v);
    if (p.classList.contains("array-table")) {
      await Promise.all(d(p).map((v) => r(v, m)));
      return;
    }
    const w = [], E = Array.from(p.querySelectorAll(":scope > tbody > tr")).flatMap((v) => {
      const g = v.querySelector(":scope > .object-property");
      return g ? [{
        propElem: g,
        valueElem: v.querySelector(":scope > .object-value"),
        name: g.getAttribute("data-property") || g.textContent.trim()
      }] : [];
    }), D = E.filter(({ name: v }) => Ve(v, m) === "@type").flatMap(({ valueElem: v }) => v ? f(v) : []).map((v) => v.textContent.trim()).sort().reduce((v, g) => {
      var A;
      const $ = (A = nt(g, m)) === null || A === void 0 ? void 0 : A["@context"];
      return $ === void 0 ? v : rt(v, $);
    }, m);
    for (const { propElem: v, valueElem: g, name: A } of E) {
      const $ = Ve(A, D);
      let I = m;
      if ($ === "@type")
        g && i(g, m, { vocab: !0, base: !0 }), F(v, Cs, s.replaceElements);
      else if ($ === "@id")
        g && i(g, D, { base: !0 });
      else if ($)
        I = D;
      else {
        const P = nt(A, D), K = Pt(A, D, { vocab: !0 });
        K && F(v, K, s.replaceElements), (P == null ? void 0 : P["@context"]) !== void 0 && (I = rt(m, P["@context"]));
        const H = P == null ? void 0 : P["@type"];
        if (g && (H === "@id" || H === "@vocab")) {
          const lt = (P == null ? void 0 : P["@context"]) === void 0 ? D : rt(D, P["@context"]);
          i(g, lt, { vocab: H === "@vocab", base: !0 });
        }
      }
      g && w.push(...d(g).map((P) => r(P, I)));
    }
    await Promise.all(w);
  }, x = rt([], c ?? {}), _ = n(t) ? [t] : d(t);
  await Promise.all(_.map((p) => r(p, x)));
}
var vs = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  augment: ws,
  createPropertiesTable: Ns
}), Ms = {
  ...xs,
  ...Zi,
  ...vs
};
export {
  ws as augment,
  Ns as createPropertiesTable,
  Ms as default,
  re as defaultFetchResourceOptions,
  oi as fetchResource,
  te as findInStore,
  Ze as loadContext,
  se as loadContextEntries,
  Fs as loadFeature
};
