function Kt(y, s) {
  for (var p = 0; p < s.length; p++) {
    const f = s[p];
    if (typeof f != "string" && !Array.isArray(f)) {
      for (const L in f)
        if (L !== "default" && !(L in y)) {
          const r = Object.getOwnPropertyDescriptor(f, L);
          r && Object.defineProperty(y, L, r.get ? r : {
            enumerable: !0,
            get: () => f[L]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(y, Symbol.toStringTag, { value: "Module" }));
}
var rt = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Wt(y) {
  return y && y.__esModule && Object.prototype.hasOwnProperty.call(y, "default") ? y.default : y;
}
function Yt(y) {
  if (Object.prototype.hasOwnProperty.call(y, "__esModule")) return y;
  var s = y.default;
  if (typeof s == "function") {
    var p = function f() {
      return this instanceof f ? Reflect.construct(s, arguments, this.constructor) : s.apply(this, arguments);
    };
    p.prototype = s.prototype;
  } else p = {};
  return Object.defineProperty(p, "__esModule", { value: !0 }), Object.keys(y).forEach(function(f) {
    var L = Object.getOwnPropertyDescriptor(y, f);
    Object.defineProperty(p, f, L.get ? L : {
      enumerable: !0,
      get: function() {
        return y[f];
      }
    });
  }), p;
}
var pe = {}, ge, it;
function Ce() {
  return it || (it = 1, ge = class Bt {
    /**
     * Creates a new IdentifierIssuer. A IdentifierIssuer issues unique
     * identifiers, keeping track of any previously issued identifiers.
     *
     * @param prefix the prefix to use ('<prefix><counter>').
     * @param existing an existing Map to use.
     * @param counter the counter to use.
     */
    constructor(s, p = /* @__PURE__ */ new Map(), f = 0) {
      this.prefix = s, this._existing = p, this.counter = f;
    }
    /**
     * Copies this IdentifierIssuer.
     *
     * @return a copy of this IdentifierIssuer.
     */
    clone() {
      const { prefix: s, _existing: p, counter: f } = this;
      return new Bt(s, new Map(p), f);
    }
    /**
     * Gets the new identifier for the given old identifier, where if no old
     * identifier is given a new identifier will be generated.
     *
     * @param [old] the old identifier to get the new identifier for.
     *
     * @return the new identifier.
     */
    getId(s) {
      const p = s && this._existing.get(s);
      if (p)
        return p;
      const f = this.prefix + this.counter;
      return this.counter++, s && this._existing.set(s, f), f;
    }
    /**
     * Returns true if the given old identifer has already been assigned a new
     * identifier.
     *
     * @param old the old identifier to check.
     *
     * @return true if the old identifier has been assigned a new identifier,
     *   false if not.
     */
    hasId(s) {
      return this._existing.has(s);
    }
    /**
     * Returns all of the IDs that have been issued new IDs in the order in
     * which they were issued new IDs.
     *
     * @return the list of old IDs that has been issued new IDs in order.
     */
    getOldIds() {
      return [...this._existing.keys()];
    }
  }), ge;
}
var ye = {}, st;
function Ct() {
  return st || (st = 1, (function(y, s) {
    if (y.setImmediate)
      return;
    var p = 1, f = {}, L = !1, r = y.document, t;
    function n(k) {
      typeof k != "function" && (k = new Function("" + k));
      for (var h = new Array(arguments.length - 1), e = 0; e < h.length; e++)
        h[e] = arguments[e + 1];
      var i = { callback: k, args: h };
      return f[p] = i, t(p), p++;
    }
    function a(k) {
      delete f[k];
    }
    function b(k) {
      var h = k.callback, e = k.args;
      switch (e.length) {
        case 0:
          h();
          break;
        case 1:
          h(e[0]);
          break;
        case 2:
          h(e[0], e[1]);
          break;
        case 3:
          h(e[0], e[1], e[2]);
          break;
        default:
          h.apply(s, e);
          break;
      }
    }
    function N(k) {
      if (L)
        setTimeout(N, 0, k);
      else {
        var h = f[k];
        if (h) {
          L = !0;
          try {
            b(h);
          } finally {
            a(k), L = !1;
          }
        }
      }
    }
    function O() {
      t = function(k) {
        process.nextTick(function() {
          N(k);
        });
      };
    }
    function u() {
      if (y.postMessage && !y.importScripts) {
        var k = !0, h = y.onmessage;
        return y.onmessage = function() {
          k = !1;
        }, y.postMessage("", "*"), y.onmessage = h, k;
      }
    }
    function l() {
      var k = "setImmediate$" + Math.random() + "$", h = function(e) {
        e.source === y && typeof e.data == "string" && e.data.indexOf(k) === 0 && N(+e.data.slice(k.length));
      };
      y.addEventListener ? y.addEventListener("message", h, !1) : y.attachEvent("onmessage", h), t = function(e) {
        y.postMessage(k + e, "*");
      };
    }
    function w() {
      var k = new MessageChannel();
      k.port1.onmessage = function(h) {
        var e = h.data;
        N(e);
      }, t = function(h) {
        k.port2.postMessage(h);
      };
    }
    function _() {
      var k = r.documentElement;
      t = function(h) {
        var e = r.createElement("script");
        e.onreadystatechange = function() {
          N(h), e.onreadystatechange = null, k.removeChild(e), e = null;
        }, k.appendChild(e);
      };
    }
    function D() {
      t = function(k) {
        setTimeout(N, 0, k);
      };
    }
    var H = Object.getPrototypeOf && Object.getPrototypeOf(y);
    H = H && H.setTimeout ? H : y, {}.toString.call(y.process) === "[object process]" ? O() : u() ? l() : y.MessageChannel ? w() : r && "onreadystatechange" in r.createElement("script") ? _() : D(), H.setImmediate = n, H.clearImmediate = a;
  })(typeof self > "u" ? typeof rt > "u" ? ye : rt : self)), ye;
}
/*!
 * Copyright (c) 2016-2022 Digital Bazaar, Inc. All rights reserved.
 */
var ve, at;
function ue() {
  if (at) return ve;
  at = 1, Ct();
  const y = self.crypto || self.msCrypto;
  return ve = class {
    /**
     * Creates a new MessageDigest.
     *
     * @param algorithm the algorithm to use.
     */
    constructor(p) {
      if (!(y && y.subtle))
        throw new Error("crypto.subtle not found.");
      if (p === "sha256")
        this.algorithm = { name: "SHA-256" };
      else if (p === "sha1")
        this.algorithm = { name: "SHA-1" };
      else
        throw new Error(`Unsupported algorithm "${p}".`);
      this._content = "";
    }
    update(p) {
      this._content += p;
    }
    async digest() {
      const p = new TextEncoder().encode(this._content), f = new Uint8Array(
        await y.subtle.digest(this.algorithm, p)
      );
      let L = "";
      for (let r = 0; r < f.length; ++r)
        L += f[r].toString(16).padStart(2, "0");
      return L;
    }
  }, ve;
}
/*!
 * Copyright (c) 2016-2022 Digital Bazaar, Inc. All rights reserved.
 */
var me, ot;
function Vt() {
  return ot || (ot = 1, me = class {
    /**
     * A Permuter iterates over all possible permutations of the given array
     * of elements.
     *
     * @param list the array of elements to iterate over.
     */
    constructor(s) {
      this.current = s.sort(), this.done = !1, this.dir = /* @__PURE__ */ new Map();
      for (let p = 0; p < s.length; ++p)
        this.dir.set(s[p], !0);
    }
    /**
     * Returns true if there is another permutation.
     *
     * @return true if there is another permutation, false if not.
     */
    hasNext() {
      return !this.done;
    }
    /**
     * Gets the next permutation. Call hasNext() to ensure there is another one
     * first.
     *
     * @return the next permutation.
     */
    next() {
      const { current: s, dir: p } = this, f = s.slice();
      let L = null, r = 0;
      const t = s.length;
      for (let n = 0; n < t; ++n) {
        const a = s[n], b = p.get(a);
        (L === null || a > L) && (b && n > 0 && a > s[n - 1] || !b && n < t - 1 && a > s[n + 1]) && (L = a, r = n);
      }
      if (L === null)
        this.done = !0;
      else {
        const n = p.get(L) ? r - 1 : r + 1;
        s[r] = s[n], s[n] = L;
        for (const a of s)
          a > L && p.set(a, !p.get(a));
      }
      return f;
    }
  }), me;
}
/*!
 * Copyright (c) 2016-2022 Digital Bazaar, Inc. All rights reserved.
 */
var be, lt;
function Ze() {
  if (lt) return be;
  lt = 1;
  const s = "http://www.w3.org/1999/02/22-rdf-syntax-ns#" + "langString", p = "http://www.w3.org/2001/XMLSchema#string", f = "NamedNode", L = "BlankNode", r = "Literal", t = "DefaultGraph", n = {};
  (() => {
    const l = "(?:<([^:]+:[^>]*)>)", _ = "A-Za-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌-‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�" + "_", D = _ + "0-9-·̀-ͯ‿-⁀", k = "(_:(?:[" + _ + "0-9])(?:(?:[" + D + ".])*(?:[" + D + "]))?)", h = '"([^"\\\\]*(?:\\\\.[^"\\\\]*)*)"', e = "(?:\\^\\^" + l + ")", c = "(?:" + h + "(?:" + e + "|" + "(?:@([a-zA-Z]+(?:-[a-zA-Z0-9]+)*))" + ")?)", j = "[ \\t]+", d = "[ \\t]*", x = "(?:" + l + "|" + k + ")" + j, m = l + j, J = "(?:" + l + "|" + k + "|" + c + ")" + d, M = "(?:\\.|(?:(?:" + l + "|" + k + ")" + d + "\\.))";
    n.eoln = /(?:\r\n)|(?:\n)|(?:\r)/g, n.empty = new RegExp("^" + d + "$"), n.quad = new RegExp(
      "^" + d + x + m + J + M + d + "$"
    );
  })(), be = class ce {
    /**
     * Parses RDF in the form of N-Quads.
     *
     * @param input the N-Quads input to parse.
     *
     * @return an RDF dataset (an array of quads per http://rdf.js.org/).
     */
    static parse(w) {
      const _ = [], D = {}, H = w.split(n.eoln);
      let k = 0;
      for (const h of H) {
        if (k++, n.empty.test(h))
          continue;
        const e = h.match(n.quad);
        if (e === null)
          throw new Error("N-Quads parse error on line " + k + ".");
        const i = { subject: null, predicate: null, object: null, graph: null };
        if (e[1] !== void 0 ? i.subject = { termType: f, value: e[1] } : i.subject = { termType: L, value: e[2] }, i.predicate = { termType: f, value: e[3] }, e[4] !== void 0 ? i.object = { termType: f, value: e[4] } : e[5] !== void 0 ? i.object = { termType: L, value: e[5] } : (i.object = {
          termType: r,
          value: void 0,
          datatype: {
            termType: f
          }
        }, e[7] !== void 0 ? i.object.datatype.value = e[7] : e[8] !== void 0 ? (i.object.datatype.value = s, i.object.language = e[8]) : i.object.datatype.value = p, i.object.value = u(e[6])), e[9] !== void 0 ? i.graph = {
          termType: f,
          value: e[9]
        } : e[10] !== void 0 ? i.graph = {
          termType: L,
          value: e[10]
        } : i.graph = {
          termType: t,
          value: ""
        }, !(i.graph.value in D))
          D[i.graph.value] = [i], _.push(i);
        else {
          let c = !0;
          const j = D[i.graph.value];
          for (const d of j)
            if (a(d, i)) {
              c = !1;
              break;
            }
          c && (j.push(i), _.push(i));
        }
      }
      return _;
    }
    /**
     * Converts an RDF dataset to N-Quads.
     *
     * @param dataset (array of quads) the RDF dataset to convert.
     *
     * @return the N-Quads string.
     */
    static serialize(w) {
      Array.isArray(w) || (w = ce.legacyDatasetToQuads(w));
      const _ = [];
      for (const D of w)
        _.push(ce.serializeQuad(D));
      return _.sort().join("");
    }
    /**
     * Converts RDF quad components to an N-Quad string (a single quad).
     *
     * @param {Object} s - N-Quad subject component.
     * @param {Object} p - N-Quad predicate component.
     * @param {Object} o - N-Quad object component.
     * @param {Object} g - N-Quad graph component.
     *
     * @return {string} the N-Quad.
     */
    static serializeQuadComponents(w, _, D, H) {
      let k = "";
      return w.termType === f ? k += `<${w.value}>` : k += `${w.value}`, k += ` <${_.value}> `, D.termType === f ? k += `<${D.value}>` : D.termType === L ? k += D.value : (k += `"${N(D.value)}"`, D.datatype.value === s ? D.language && (k += `@${D.language}`) : D.datatype.value !== p && (k += `^^<${D.datatype.value}>`)), H.termType === f ? k += ` <${H.value}>` : H.termType === L && (k += ` ${H.value}`), k += ` .
`, k;
    }
    /**
     * Converts an RDF quad to an N-Quad string (a single quad).
     *
     * @param quad the RDF quad convert.
     *
     * @return the N-Quad string.
     */
    static serializeQuad(w) {
      return ce.serializeQuadComponents(
        w.subject,
        w.predicate,
        w.object,
        w.graph
      );
    }
    /**
     * Converts a legacy-formatted dataset to an array of quads dataset per
     * http://rdf.js.org/.
     *
     * @param dataset the legacy dataset to convert.
     *
     * @return the array of quads dataset.
     */
    static legacyDatasetToQuads(w) {
      const _ = [], D = {
        "blank node": L,
        IRI: f,
        literal: r
      };
      for (const H in w)
        w[H].forEach((h) => {
          const e = {};
          for (const i in h) {
            const c = h[i], j = {
              termType: D[c.type],
              value: c.value
            };
            j.termType === r && (j.datatype = {
              termType: f
            }, "datatype" in c && (j.datatype.value = c.datatype), "language" in c ? ("datatype" in c || (j.datatype.value = s), j.language = c.language) : "datatype" in c || (j.datatype.value = p)), e[i] = j;
          }
          H === "@default" ? e.graph = {
            termType: t,
            value: ""
          } : e.graph = {
            termType: H.startsWith("_:") ? L : f,
            value: H
          }, _.push(e);
        });
      return _;
    }
  };
  function a(l, w) {
    return !(l.subject.termType === w.subject.termType && l.object.termType === w.object.termType) || !(l.subject.value === w.subject.value && l.predicate.value === w.predicate.value && l.object.value === w.object.value) ? !1 : l.object.termType !== r ? !0 : l.object.datatype.termType === w.object.datatype.termType && l.object.language === w.object.language && l.object.datatype.value === w.object.datatype.value;
  }
  const b = /["\\\n\r]/g;
  function N(l) {
    return l.replace(b, function(w) {
      switch (w) {
        case '"':
          return '\\"';
        case "\\":
          return "\\\\";
        case `
`:
          return "\\n";
        case "\r":
          return "\\r";
      }
    });
  }
  const O = /(?:\\([tbnrf"'\\]))|(?:\\u([0-9A-Fa-f]{4}))|(?:\\U([0-9A-Fa-f]{8}))/g;
  function u(l) {
    return l.replace(O, function(w, _, D, H) {
      if (_)
        switch (_) {
          case "t":
            return "	";
          case "b":
            return "\b";
          case "n":
            return `
`;
          case "r":
            return "\r";
          case "f":
            return "\f";
          case '"':
            return '"';
          case "'":
            return "'";
          case "\\":
            return "\\";
        }
      if (D)
        return String.fromCharCode(parseInt(D, 16));
      if (H)
        throw new Error("Unsupported U escape");
    });
  }
  return be;
}
/*!
 * Copyright (c) 2016-2022 Digital Bazaar, Inc. All rights reserved.
 */
var we, ct;
function Gt() {
  if (ct) return we;
  ct = 1;
  const y = Ce(), s = ue(), p = Vt(), f = Ze();
  we = class {
    constructor({
      createMessageDigest: t = () => new s("sha256"),
      canonicalIdMap: n = /* @__PURE__ */ new Map(),
      maxDeepIterations: a = 1 / 0
    } = {}) {
      this.name = "URDNA2015", this.blankNodeInfo = /* @__PURE__ */ new Map(), this.canonicalIssuer = new y("_:c14n", n), this.createMessageDigest = t, this.maxDeepIterations = a, this.quads = null, this.deepIterations = null;
    }
    // 4.4) Normalization Algorithm
    async main(t) {
      this.deepIterations = /* @__PURE__ */ new Map(), this.quads = t;
      for (const l of t)
        this._addBlankNodeQuadInfo({ quad: l, component: l.subject }), this._addBlankNodeQuadInfo({ quad: l, component: l.object }), this._addBlankNodeQuadInfo({ quad: l, component: l.graph });
      const n = /* @__PURE__ */ new Map(), a = [...this.blankNodeInfo.keys()];
      let b = 0;
      for (const l of a)
        ++b % 100 === 0 && await this._yield(), await this._hashAndTrackBlankNode({ id: l, hashToBlankNodes: n });
      const N = [...n.keys()].sort(), O = [];
      for (const l of N) {
        const w = n.get(l);
        if (w.length > 1) {
          O.push(w);
          continue;
        }
        const _ = w[0];
        this.canonicalIssuer.getId(_);
      }
      for (const l of O) {
        const w = [];
        for (const _ of l) {
          if (this.canonicalIssuer.hasId(_))
            continue;
          const D = new y("_:b");
          D.getId(_);
          const H = await this.hashNDegreeQuads(_, D);
          w.push(H);
        }
        w.sort(L);
        for (const _ of w) {
          const D = _.issuer.getOldIds();
          for (const H of D)
            this.canonicalIssuer.getId(H);
        }
      }
      const u = [];
      for (const l of this.quads) {
        const w = f.serializeQuadComponents(
          this._componentWithCanonicalId(l.subject),
          l.predicate,
          this._componentWithCanonicalId(l.object),
          this._componentWithCanonicalId(l.graph)
        );
        u.push(w);
      }
      return u.sort(), u.join("");
    }
    // 4.6) Hash First Degree Quads
    async hashFirstDegreeQuads(t) {
      const n = [], a = this.blankNodeInfo.get(t), b = a.quads;
      for (const O of b) {
        const u = {
          subject: null,
          predicate: O.predicate,
          object: null,
          graph: null
        };
        u.subject = this.modifyFirstDegreeComponent(
          t,
          O.subject,
          "subject"
        ), u.object = this.modifyFirstDegreeComponent(
          t,
          O.object,
          "object"
        ), u.graph = this.modifyFirstDegreeComponent(
          t,
          O.graph,
          "graph"
        ), n.push(f.serializeQuad(u));
      }
      n.sort();
      const N = this.createMessageDigest();
      for (const O of n)
        N.update(O);
      return a.hash = await N.digest(), a.hash;
    }
    // 4.7) Hash Related Blank Node
    async hashRelatedBlankNode(t, n, a, b) {
      let N;
      this.canonicalIssuer.hasId(t) ? N = this.canonicalIssuer.getId(t) : a.hasId(t) ? N = a.getId(t) : N = this.blankNodeInfo.get(t).hash;
      const O = this.createMessageDigest();
      return O.update(b), b !== "g" && O.update(this.getRelatedPredicate(n)), O.update(N), O.digest();
    }
    // 4.8) Hash N-Degree Quads
    async hashNDegreeQuads(t, n) {
      const a = this.deepIterations.get(t) || 0;
      if (a > this.maxDeepIterations)
        throw new Error(
          `Maximum deep iterations (${this.maxDeepIterations}) exceeded.`
        );
      this.deepIterations.set(t, a + 1);
      const b = this.createMessageDigest(), N = await this.createHashToRelated(t, n), O = [...N.keys()].sort();
      for (const u of O) {
        b.update(u);
        let l = "", w;
        const _ = new p(N.get(u));
        let D = 0;
        for (; _.hasNext(); ) {
          const H = _.next();
          ++D % 3 === 0 && await this._yield();
          let k = n.clone(), h = "";
          const e = [];
          let i = !1;
          for (const c of H)
            if (this.canonicalIssuer.hasId(c) ? h += this.canonicalIssuer.getId(c) : (k.hasId(c) || e.push(c), h += k.getId(c)), l.length !== 0 && h > l) {
              i = !0;
              break;
            }
          if (!i) {
            for (const c of e) {
              const j = await this.hashNDegreeQuads(c, k);
              if (h += k.getId(c), h += `<${j.hash}>`, k = j.issuer, l.length !== 0 && h > l) {
                i = !0;
                break;
              }
            }
            i || (l.length === 0 || h < l) && (l = h, w = k);
          }
        }
        b.update(l), n = w;
      }
      return { hash: await b.digest(), issuer: n };
    }
    // helper for modifying component during Hash First Degree Quads
    modifyFirstDegreeComponent(t, n) {
      return n.termType !== "BlankNode" ? n : {
        termType: "BlankNode",
        value: n.value === t ? "_:a" : "_:z"
      };
    }
    // helper for getting a related predicate
    getRelatedPredicate(t) {
      return `<${t.predicate.value}>`;
    }
    // helper for creating hash to related blank nodes map
    async createHashToRelated(t, n) {
      const a = /* @__PURE__ */ new Map(), b = this.blankNodeInfo.get(t).quads;
      let N = 0;
      for (const O of b)
        ++N % 100 === 0 && await this._yield(), await Promise.all([
          this._addRelatedBlankNodeHash({
            quad: O,
            component: O.subject,
            position: "s",
            id: t,
            issuer: n,
            hashToRelated: a
          }),
          this._addRelatedBlankNodeHash({
            quad: O,
            component: O.object,
            position: "o",
            id: t,
            issuer: n,
            hashToRelated: a
          }),
          this._addRelatedBlankNodeHash({
            quad: O,
            component: O.graph,
            position: "g",
            id: t,
            issuer: n,
            hashToRelated: a
          })
        ]);
      return a;
    }
    async _hashAndTrackBlankNode({ id: t, hashToBlankNodes: n }) {
      const a = await this.hashFirstDegreeQuads(t), b = n.get(a);
      b ? b.push(t) : n.set(a, [t]);
    }
    _addBlankNodeQuadInfo({ quad: t, component: n }) {
      if (n.termType !== "BlankNode")
        return;
      const a = n.value, b = this.blankNodeInfo.get(a);
      b ? b.quads.add(t) : this.blankNodeInfo.set(a, { quads: /* @__PURE__ */ new Set([t]), hash: null });
    }
    async _addRelatedBlankNodeHash({ quad: t, component: n, position: a, id: b, issuer: N, hashToRelated: O }) {
      if (!(n.termType === "BlankNode" && n.value !== b))
        return;
      const u = n.value, l = await this.hashRelatedBlankNode(
        u,
        t,
        N,
        a
      ), w = O.get(l);
      w ? w.push(u) : O.set(l, [u]);
    }
    // canonical ids for 7.1
    _componentWithCanonicalId(t) {
      return t.termType === "BlankNode" && !t.value.startsWith(this.canonicalIssuer.prefix) ? {
        termType: "BlankNode",
        value: this.canonicalIssuer.getId(t.value)
      } : t;
    }
    async _yield() {
      return new Promise((t) => setImmediate(t));
    }
  };
  function L(r, t) {
    return r.hash < t.hash ? -1 : r.hash > t.hash ? 1 : 0;
  }
  return we;
}
/*!
 * Copyright (c) 2016-2022 Digital Bazaar, Inc. All rights reserved.
 */
var Ie, ut;
function Zt() {
  if (ut) return Ie;
  ut = 1;
  const y = ue(), s = Gt();
  return Ie = class extends s {
    constructor() {
      super(), this.name = "URGNA2012", this.createMessageDigest = () => new y("sha1");
    }
    // helper for modifying component during Hash First Degree Quads
    modifyFirstDegreeComponent(f, L, r) {
      return L.termType !== "BlankNode" ? L : r === "graph" ? {
        termType: "BlankNode",
        value: "_:g"
      } : {
        termType: "BlankNode",
        value: L.value === f ? "_:a" : "_:z"
      };
    }
    // helper for getting a related predicate
    getRelatedPredicate(f) {
      return f.predicate.value;
    }
    // helper for creating hash to related blank nodes map
    async createHashToRelated(f, L) {
      const r = /* @__PURE__ */ new Map(), t = this.blankNodeInfo.get(f).quads;
      let n = 0;
      for (const a of t) {
        let b, N;
        if (a.subject.termType === "BlankNode" && a.subject.value !== f)
          N = a.subject.value, b = "p";
        else if (a.object.termType === "BlankNode" && a.object.value !== f)
          N = a.object.value, b = "r";
        else
          continue;
        ++n % 100 === 0 && await this._yield();
        const O = await this.hashRelatedBlankNode(
          N,
          a,
          L,
          b
        ), u = r.get(O);
        u ? u.push(N) : r.set(O, [N]);
      }
      return r;
    }
  }, Ie;
}
/*!
 * Copyright (c) 2016-2022 Digital Bazaar, Inc. All rights reserved.
 */
var xe, dt;
function zt() {
  if (dt) return xe;
  dt = 1;
  const y = Ce(), s = ue(), p = Vt(), f = Ze();
  xe = class {
    constructor({
      createMessageDigest: t = () => new s("sha256"),
      canonicalIdMap: n = /* @__PURE__ */ new Map(),
      maxDeepIterations: a = 1 / 0
    } = {}) {
      this.name = "URDNA2015", this.blankNodeInfo = /* @__PURE__ */ new Map(), this.canonicalIssuer = new y("_:c14n", n), this.createMessageDigest = t, this.maxDeepIterations = a, this.quads = null, this.deepIterations = null;
    }
    // 4.4) Normalization Algorithm
    main(t) {
      this.deepIterations = /* @__PURE__ */ new Map(), this.quads = t;
      for (const u of t)
        this._addBlankNodeQuadInfo({ quad: u, component: u.subject }), this._addBlankNodeQuadInfo({ quad: u, component: u.object }), this._addBlankNodeQuadInfo({ quad: u, component: u.graph });
      const n = /* @__PURE__ */ new Map(), a = [...this.blankNodeInfo.keys()];
      for (const u of a)
        this._hashAndTrackBlankNode({ id: u, hashToBlankNodes: n });
      const b = [...n.keys()].sort(), N = [];
      for (const u of b) {
        const l = n.get(u);
        if (l.length > 1) {
          N.push(l);
          continue;
        }
        const w = l[0];
        this.canonicalIssuer.getId(w);
      }
      for (const u of N) {
        const l = [];
        for (const w of u) {
          if (this.canonicalIssuer.hasId(w))
            continue;
          const _ = new y("_:b");
          _.getId(w);
          const D = this.hashNDegreeQuads(w, _);
          l.push(D);
        }
        l.sort(L);
        for (const w of l) {
          const _ = w.issuer.getOldIds();
          for (const D of _)
            this.canonicalIssuer.getId(D);
        }
      }
      const O = [];
      for (const u of this.quads) {
        const l = f.serializeQuadComponents(
          this._componentWithCanonicalId({ component: u.subject }),
          u.predicate,
          this._componentWithCanonicalId({ component: u.object }),
          this._componentWithCanonicalId({ component: u.graph })
        );
        O.push(l);
      }
      return O.sort(), O.join("");
    }
    // 4.6) Hash First Degree Quads
    hashFirstDegreeQuads(t) {
      const n = [], a = this.blankNodeInfo.get(t), b = a.quads;
      for (const O of b) {
        const u = {
          subject: null,
          predicate: O.predicate,
          object: null,
          graph: null
        };
        u.subject = this.modifyFirstDegreeComponent(
          t,
          O.subject,
          "subject"
        ), u.object = this.modifyFirstDegreeComponent(
          t,
          O.object,
          "object"
        ), u.graph = this.modifyFirstDegreeComponent(
          t,
          O.graph,
          "graph"
        ), n.push(f.serializeQuad(u));
      }
      n.sort();
      const N = this.createMessageDigest();
      for (const O of n)
        N.update(O);
      return a.hash = N.digest(), a.hash;
    }
    // 4.7) Hash Related Blank Node
    hashRelatedBlankNode(t, n, a, b) {
      let N;
      this.canonicalIssuer.hasId(t) ? N = this.canonicalIssuer.getId(t) : a.hasId(t) ? N = a.getId(t) : N = this.blankNodeInfo.get(t).hash;
      const O = this.createMessageDigest();
      return O.update(b), b !== "g" && O.update(this.getRelatedPredicate(n)), O.update(N), O.digest();
    }
    // 4.8) Hash N-Degree Quads
    hashNDegreeQuads(t, n) {
      const a = this.deepIterations.get(t) || 0;
      if (a > this.maxDeepIterations)
        throw new Error(
          `Maximum deep iterations (${this.maxDeepIterations}) exceeded.`
        );
      this.deepIterations.set(t, a + 1);
      const b = this.createMessageDigest(), N = this.createHashToRelated(t, n), O = [...N.keys()].sort();
      for (const u of O) {
        b.update(u);
        let l = "", w;
        const _ = new p(N.get(u));
        for (; _.hasNext(); ) {
          const D = _.next();
          let H = n.clone(), k = "";
          const h = [];
          let e = !1;
          for (const i of D)
            if (this.canonicalIssuer.hasId(i) ? k += this.canonicalIssuer.getId(i) : (H.hasId(i) || h.push(i), k += H.getId(i)), l.length !== 0 && k > l) {
              e = !0;
              break;
            }
          if (!e) {
            for (const i of h) {
              const c = this.hashNDegreeQuads(i, H);
              if (k += H.getId(i), k += `<${c.hash}>`, H = c.issuer, l.length !== 0 && k > l) {
                e = !0;
                break;
              }
            }
            e || (l.length === 0 || k < l) && (l = k, w = H);
          }
        }
        b.update(l), n = w;
      }
      return { hash: b.digest(), issuer: n };
    }
    // helper for modifying component during Hash First Degree Quads
    modifyFirstDegreeComponent(t, n) {
      return n.termType !== "BlankNode" ? n : {
        termType: "BlankNode",
        value: n.value === t ? "_:a" : "_:z"
      };
    }
    // helper for getting a related predicate
    getRelatedPredicate(t) {
      return `<${t.predicate.value}>`;
    }
    // helper for creating hash to related blank nodes map
    createHashToRelated(t, n) {
      const a = /* @__PURE__ */ new Map(), b = this.blankNodeInfo.get(t).quads;
      for (const N of b)
        this._addRelatedBlankNodeHash({
          quad: N,
          component: N.subject,
          position: "s",
          id: t,
          issuer: n,
          hashToRelated: a
        }), this._addRelatedBlankNodeHash({
          quad: N,
          component: N.object,
          position: "o",
          id: t,
          issuer: n,
          hashToRelated: a
        }), this._addRelatedBlankNodeHash({
          quad: N,
          component: N.graph,
          position: "g",
          id: t,
          issuer: n,
          hashToRelated: a
        });
      return a;
    }
    _hashAndTrackBlankNode({ id: t, hashToBlankNodes: n }) {
      const a = this.hashFirstDegreeQuads(t), b = n.get(a);
      b ? b.push(t) : n.set(a, [t]);
    }
    _addBlankNodeQuadInfo({ quad: t, component: n }) {
      if (n.termType !== "BlankNode")
        return;
      const a = n.value, b = this.blankNodeInfo.get(a);
      b ? b.quads.add(t) : this.blankNodeInfo.set(a, { quads: /* @__PURE__ */ new Set([t]), hash: null });
    }
    _addRelatedBlankNodeHash({ quad: t, component: n, position: a, id: b, issuer: N, hashToRelated: O }) {
      if (!(n.termType === "BlankNode" && n.value !== b))
        return;
      const u = n.value, l = this.hashRelatedBlankNode(u, t, N, a), w = O.get(l);
      w ? w.push(u) : O.set(l, [u]);
    }
    // canonical ids for 7.1
    _componentWithCanonicalId({ component: t }) {
      return t.termType === "BlankNode" && !t.value.startsWith(this.canonicalIssuer.prefix) ? {
        termType: "BlankNode",
        value: this.canonicalIssuer.getId(t.value)
      } : t;
    }
  };
  function L(r, t) {
    return r.hash < t.hash ? -1 : r.hash > t.hash ? 1 : 0;
  }
  return xe;
}
/*!
 * Copyright (c) 2016-2021 Digital Bazaar, Inc. All rights reserved.
 */
var Ne, ft;
function en() {
  if (ft) return Ne;
  ft = 1;
  const y = ue(), s = zt();
  return Ne = class extends s {
    constructor() {
      super(), this.name = "URGNA2012", this.createMessageDigest = () => new y("sha1");
    }
    // helper for modifying component during Hash First Degree Quads
    modifyFirstDegreeComponent(f, L, r) {
      return L.termType !== "BlankNode" ? L : r === "graph" ? {
        termType: "BlankNode",
        value: "_:g"
      } : {
        termType: "BlankNode",
        value: L.value === f ? "_:a" : "_:z"
      };
    }
    // helper for getting a related predicate
    getRelatedPredicate(f) {
      return f.predicate.value;
    }
    // helper for creating hash to related blank nodes map
    createHashToRelated(f, L) {
      const r = /* @__PURE__ */ new Map(), t = this.blankNodeInfo.get(f).quads;
      for (const n of t) {
        let a, b;
        if (n.subject.termType === "BlankNode" && n.subject.value !== f)
          b = n.subject.value, a = "p";
        else if (n.object.termType === "BlankNode" && n.object.value !== f)
          b = n.object.value, a = "r";
        else
          continue;
        const N = this.hashRelatedBlankNode(b, n, L, a), O = r.get(N);
        O ? O.push(b) : r.set(N, [b]);
      }
      return r;
    }
  }, Ne;
}
const tn = {}, nn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: tn
}, Symbol.toStringTag, { value: "Module" })), rn = /* @__PURE__ */ Yt(nn);
var ht;
function sn() {
  return ht || (ht = 1, (function(y) {
    const s = Gt(), p = Zt(), f = zt(), L = en();
    let r;
    try {
      r = rn;
    } catch {
    }
    function t(n) {
      return Array.isArray(n) ? n : y.NQuads.legacyDatasetToQuads(n);
    }
    y.NQuads = Ze(), y.IdentifierIssuer = Ce(), y._rdfCanonizeNative = function(n) {
      return n && (r = n), r;
    }, y.canonize = async function(n, a) {
      const b = t(n);
      if (a.useNative) {
        if (!r)
          throw new Error("rdf-canonize-native not available");
        if (a.createMessageDigest)
          throw new Error(
            '"createMessageDigest" cannot be used with "useNative".'
          );
        return new Promise((N, O) => r.canonize(b, a, (u, l) => u ? O(u) : N(l)));
      }
      if (a.algorithm === "URDNA2015")
        return new s(a).main(b);
      if (a.algorithm === "URGNA2012") {
        if (a.createMessageDigest)
          throw new Error(
            '"createMessageDigest" cannot be used with "URGNA2012".'
          );
        return new p(a).main(b);
      }
      throw "algorithm" in a ? new Error(
        "Invalid RDF Dataset Canonicalization algorithm: " + a.algorithm
      ) : new Error("No RDF Dataset Canonicalization algorithm specified.");
    }, y._canonizeSync = function(n, a) {
      const b = t(n);
      if (a.useNative) {
        if (!r)
          throw new Error("rdf-canonize-native not available");
        if (a.createMessageDigest)
          throw new Error(
            '"createMessageDigest" cannot be used with "useNative".'
          );
        return r.canonizeSync(b, a);
      }
      if (a.algorithm === "URDNA2015")
        return new f(a).main(b);
      if (a.algorithm === "URGNA2012") {
        if (a.createMessageDigest)
          throw new Error(
            '"createMessageDigest" cannot be used with "URGNA2012".'
          );
        return new L(a).main(b);
      }
      throw "algorithm" in a ? new Error(
        "Invalid RDF Dataset Canonicalization algorithm: " + a.algorithm
      ) : new Error("No RDF Dataset Canonicalization algorithm specified.");
    };
  })(pe)), pe;
}
var Ee, pt;
function et() {
  return pt || (pt = 1, Ee = sn()), Ee;
}
var _e, gt;
function ee() {
  if (gt) return _e;
  gt = 1;
  const y = {};
  return _e = y, y.isArray = Array.isArray, y.isBoolean = (s) => typeof s == "boolean" || Object.prototype.toString.call(s) === "[object Boolean]", y.isDouble = (s) => y.isNumber(s) && (String(s).indexOf(".") !== -1 || Math.abs(s) >= 1e21), y.isEmptyObject = (s) => y.isObject(s) && Object.keys(s).length === 0, y.isNumber = (s) => typeof s == "number" || Object.prototype.toString.call(s) === "[object Number]", y.isNumeric = (s) => !isNaN(parseFloat(s)) && isFinite(s), y.isObject = (s) => Object.prototype.toString.call(s) === "[object Object]", y.isString = (s) => typeof s == "string" || Object.prototype.toString.call(s) === "[object String]", y.isUndefined = (s) => typeof s > "u", _e;
}
var je, yt;
function re() {
  if (yt) return je;
  yt = 1;
  const y = ee(), s = {};
  return je = s, s.isSubject = (p) => y.isObject(p) && !("@value" in p || "@set" in p || "@list" in p) ? Object.keys(p).length > 1 || !("@id" in p) : !1, s.isSubjectReference = (p) => (
    // Note: A value is a subject reference if all of these hold true:
    // 1. It is an Object.
    // 2. It has a single key: @id.
    y.isObject(p) && Object.keys(p).length === 1 && "@id" in p
  ), s.isValue = (p) => (
    // Note: A value is a @value if all of these hold true:
    // 1. It is an Object.
    // 2. It has the @value property.
    y.isObject(p) && "@value" in p
  ), s.isList = (p) => (
    // Note: A value is a @list if all of these hold true:
    // 1. It is an Object.
    // 2. It has the @list property.
    y.isObject(p) && "@list" in p
  ), s.isGraph = (p) => y.isObject(p) && "@graph" in p && Object.keys(p).filter((f) => f !== "@id" && f !== "@index").length === 1, s.isSimpleGraph = (p) => s.isGraph(p) && !("@id" in p), s.isBlankNode = (p) => {
    if (y.isObject(p)) {
      if ("@id" in p) {
        const f = p["@id"];
        return !y.isString(f) || f.indexOf("_:") === 0;
      }
      return Object.keys(p).length === 0 || !("@value" in p || "@set" in p || "@list" in p);
    }
    return !1;
  }, je;
}
var Se, vt;
function ne() {
  return vt || (vt = 1, Se = class extends Error {
    /**
     * Creates a JSON-LD Error.
     *
     * @param msg the error message.
     * @param type the error type.
     * @param details the error details.
     */
    constructor(s = "An unspecified JSON-LD error occurred.", p = "jsonld.Error", f = {}) {
      super(s), this.name = p, this.message = s, this.details = f;
    }
  }), Se;
}
var Re, mt;
function te() {
  if (mt) return Re;
  mt = 1;
  const y = re(), s = ee(), p = et().IdentifierIssuer, f = ne(), L = /^[a-zA-Z]{1,8}(-[a-zA-Z0-9]{1,8})*$/, r = /(?:<[^>]*?>|"[^"]*?"|[^,])+/g, t = /\s*<([^>]*?)>\s*(?:;\s*(.*))?/, n = /(.*?)=(?:(?:"([^"]*?)")|([^"]*?))\s*(?:(?:;\s*)|$)/g, a = /^@[a-zA-Z]+$/, b = {
    headers: {
      accept: "application/ld+json, application/json"
    }
  }, N = {};
  Re = N, N.IdentifierIssuer = p, N.REGEX_BCP47 = L, N.REGEX_KEYWORD = a, N.clone = function(u) {
    if (u && typeof u == "object") {
      let l;
      if (s.isArray(u)) {
        l = [];
        for (let w = 0; w < u.length; ++w)
          l[w] = N.clone(u[w]);
      } else if (u instanceof Map) {
        l = /* @__PURE__ */ new Map();
        for (const [w, _] of u)
          l.set(w, N.clone(_));
      } else if (u instanceof Set) {
        l = /* @__PURE__ */ new Set();
        for (const w of u)
          l.add(N.clone(w));
      } else if (s.isObject(u)) {
        l = {};
        for (const w in u)
          l[w] = N.clone(u[w]);
      } else
        l = u.toString();
      return l;
    }
    return u;
  }, N.asArray = function(u) {
    return Array.isArray(u) ? u : [u];
  }, N.buildHeaders = (u = {}) => {
    if (Object.keys(u).some(
      (w) => w.toLowerCase() === "accept"
    ))
      throw new RangeError(
        'Accept header may not be specified; only "' + b.headers.accept + '" is supported.'
      );
    return Object.assign({ Accept: b.headers.accept }, u);
  }, N.parseLinkHeader = (u) => {
    const l = {}, w = u.match(r);
    for (let _ = 0; _ < w.length; ++_) {
      let D = w[_].match(t);
      if (!D)
        continue;
      const H = { target: D[1] }, k = D[2];
      for (; D = n.exec(k); )
        H[D[1]] = D[2] === void 0 ? D[3] : D[2];
      const h = H.rel || "";
      Array.isArray(l[h]) ? l[h].push(H) : l.hasOwnProperty(h) ? l[h] = [l[h], H] : l[h] = H;
    }
    return l;
  }, N.validateTypeValue = (u, l) => {
    if (!s.isString(u) && !(s.isArray(u) && u.every((w) => s.isString(w)))) {
      if (l && s.isObject(u))
        switch (Object.keys(u).length) {
          case 0:
            return;
          case 1:
            if ("@default" in u && N.asArray(u["@default"]).every((w) => s.isString(w)))
              return;
        }
      throw new f(
        'Invalid JSON-LD syntax; "@type" value must a string, an array of strings, an empty object, or a default object.',
        "jsonld.SyntaxError",
        { code: "invalid type value", value: u }
      );
    }
  }, N.hasProperty = (u, l) => {
    if (u.hasOwnProperty(l)) {
      const w = u[l];
      return !s.isArray(w) || w.length > 0;
    }
    return !1;
  }, N.hasValue = (u, l, w) => {
    if (N.hasProperty(u, l)) {
      let _ = u[l];
      const D = y.isList(_);
      if (s.isArray(_) || D) {
        D && (_ = _["@list"]);
        for (let H = 0; H < _.length; ++H)
          if (N.compareValues(w, _[H]))
            return !0;
      } else if (!s.isArray(w))
        return N.compareValues(w, _);
    }
    return !1;
  }, N.addValue = (u, l, w, _) => {
    if (_ = _ || {}, "propertyIsArray" in _ || (_.propertyIsArray = !1), "valueIsArray" in _ || (_.valueIsArray = !1), "allowDuplicate" in _ || (_.allowDuplicate = !0), "prependValue" in _ || (_.prependValue = !1), _.valueIsArray)
      u[l] = w;
    else if (s.isArray(w)) {
      w.length === 0 && _.propertyIsArray && !u.hasOwnProperty(l) && (u[l] = []), _.prependValue && (w = w.concat(u[l]), u[l] = []);
      for (let D = 0; D < w.length; ++D)
        N.addValue(u, l, w[D], _);
    } else if (u.hasOwnProperty(l)) {
      const D = !_.allowDuplicate && N.hasValue(u, l, w);
      !s.isArray(u[l]) && (!D || _.propertyIsArray) && (u[l] = [u[l]]), D || (_.prependValue ? u[l].unshift(w) : u[l].push(w));
    } else
      u[l] = _.propertyIsArray ? [w] : w;
  }, N.getValues = (u, l) => [].concat(u[l] || []), N.removeProperty = (u, l) => {
    delete u[l];
  }, N.removeValue = (u, l, w, _) => {
    _ = _ || {}, "propertyIsArray" in _ || (_.propertyIsArray = !1);
    const D = N.getValues(u, l).filter(
      (H) => !N.compareValues(H, w)
    );
    D.length === 0 ? N.removeProperty(u, l) : D.length === 1 && !_.propertyIsArray ? u[l] = D[0] : u[l] = D;
  }, N.relabelBlankNodes = (u, l) => {
    l = l || {};
    const w = l.issuer || new p("_:b");
    return O(w, u);
  }, N.compareValues = (u, l) => u === l || y.isValue(u) && y.isValue(l) && u["@value"] === l["@value"] && u["@type"] === l["@type"] && u["@language"] === l["@language"] && u["@index"] === l["@index"] ? !0 : s.isObject(u) && "@id" in u && s.isObject(l) && "@id" in l ? u["@id"] === l["@id"] : !1, N.compareShortestLeast = (u, l) => u.length < l.length ? -1 : l.length < u.length ? 1 : u === l ? 0 : u < l ? -1 : 1;
  function O(u, l) {
    if (s.isArray(l))
      for (let w = 0; w < l.length; ++w)
        l[w] = O(u, l[w]);
    else if (y.isList(l))
      l["@list"] = O(u, l["@list"]);
    else if (s.isObject(l)) {
      y.isBlankNode(l) && (l["@id"] = u.getId(l["@id"]));
      const w = Object.keys(l).sort();
      for (let _ = 0; _ < w.length; ++_) {
        const D = w[_];
        D !== "@id" && (l[D] = O(u, l[D]));
      }
    }
    return l;
  }
  return Re;
}
var Oe, bt;
function tt() {
  if (bt) return Oe;
  bt = 1;
  const y = "http://www.w3.org/1999/02/22-rdf-syntax-ns#", s = "http://www.w3.org/2001/XMLSchema#";
  return Oe = {
    // TODO: Deprecated and will be removed later. Use LINK_HEADER_CONTEXT.
    LINK_HEADER_REL: "http://www.w3.org/ns/json-ld#context",
    LINK_HEADER_CONTEXT: "http://www.w3.org/ns/json-ld#context",
    RDF: y,
    RDF_LIST: y + "List",
    RDF_FIRST: y + "first",
    RDF_REST: y + "rest",
    RDF_NIL: y + "nil",
    RDF_TYPE: y + "type",
    RDF_PLAIN_LITERAL: y + "PlainLiteral",
    RDF_XML_LITERAL: y + "XMLLiteral",
    RDF_JSON_LITERAL: y + "JSON",
    RDF_OBJECT: y + "object",
    RDF_LANGSTRING: y + "langString",
    XSD: s,
    XSD_BOOLEAN: s + "boolean",
    XSD_DOUBLE: s + "double",
    XSD_INTEGER: s + "integer",
    XSD_STRING: s + "string"
  }, Oe;
}
var De, wt;
function $t() {
  return wt || (wt = 1, De = class {
    /**
     * Creates a simple queue for requesting documents.
     */
    constructor() {
      this._requests = {};
    }
    wrapLoader(s) {
      const p = this;
      return p._loader = s, function() {
        return p.add.apply(p, arguments);
      };
    }
    async add(s) {
      let p = this._requests[s];
      if (p)
        return Promise.resolve(p);
      p = this._requests[s] = this._loader(s);
      try {
        return await p;
      } finally {
        delete this._requests[s];
      }
    }
  }), De;
}
var Le, It;
function ie() {
  if (It) return Le;
  It = 1;
  const y = ee(), s = {};
  Le = s, s.parsers = {
    simple: {
      // RFC 3986 basic parts
      keys: [
        "href",
        "scheme",
        "authority",
        "path",
        "query",
        "fragment"
      ],
      /* eslint-disable-next-line max-len */
      regex: /^(?:([^:\/?#]+):)?(?:\/\/([^\/?#]*))?([^?#]*)(?:\?([^#]*))?(?:#(.*))?/
    },
    full: {
      keys: [
        "href",
        "protocol",
        "scheme",
        "authority",
        "auth",
        "user",
        "password",
        "hostname",
        "port",
        "path",
        "directory",
        "file",
        "query",
        "fragment"
      ],
      /* eslint-disable-next-line max-len */
      regex: /^(([a-zA-Z][a-zA-Z0-9+-.]*):)?(?:\/\/((?:(([^:@]*)(?::([^:@]*))?)?@)?([^:\/?#]*)(?::(\d*))?))?(?:(((?:[^?#\/]*\/)*)([^?#]*))(?:\?([^#]*))?(?:#(.*))?)/
    }
  }, s.parse = (f, L) => {
    const r = {}, t = s.parsers[L || "full"], n = t.regex.exec(f);
    let a = t.keys.length;
    for (; a--; )
      r[t.keys[a]] = n[a] === void 0 ? null : n[a];
    return (r.scheme === "https" && r.port === "443" || r.scheme === "http" && r.port === "80") && (r.href = r.href.replace(":" + r.port, ""), r.authority = r.authority.replace(":" + r.port, ""), r.port = null), r.normalizedPath = s.removeDotSegments(r.path), r;
  }, s.prependBase = (f, L) => {
    if (f === null || s.isAbsolute(L))
      return L;
    (!f || y.isString(f)) && (f = s.parse(f || ""));
    const r = s.parse(L), t = {
      protocol: f.protocol || ""
    };
    if (r.authority !== null)
      t.authority = r.authority, t.path = r.path, t.query = r.query;
    else if (t.authority = f.authority, r.path === "")
      t.path = f.path, r.query !== null ? t.query = r.query : t.query = f.query;
    else {
      if (r.path.indexOf("/") === 0)
        t.path = r.path;
      else {
        let a = f.path;
        a = a.substr(0, a.lastIndexOf("/") + 1), (a.length > 0 || f.authority) && a.substr(-1) !== "/" && (a += "/"), a += r.path, t.path = a;
      }
      t.query = r.query;
    }
    r.path !== "" && (t.path = s.removeDotSegments(t.path));
    let n = t.protocol;
    return t.authority !== null && (n += "//" + t.authority), n += t.path, t.query !== null && (n += "?" + t.query), r.fragment !== null && (n += "#" + r.fragment), n === "" && (n = "./"), n;
  }, s.removeBase = (f, L) => {
    if (f === null)
      return L;
    (!f || y.isString(f)) && (f = s.parse(f || ""));
    let r = "";
    if (f.href !== "" ? r += (f.protocol || "") + "//" + (f.authority || "") : L.indexOf("//") && (r += "//"), L.indexOf(r) !== 0)
      return L;
    const t = s.parse(L.substr(r.length)), n = f.normalizedPath.split("/"), a = t.normalizedPath.split("/"), b = t.fragment || t.query ? 0 : 1;
    for (; n.length > 0 && a.length > b && n[0] === a[0]; )
      n.shift(), a.shift();
    let N = "";
    if (n.length > 0) {
      n.pop();
      for (let O = 0; O < n.length; ++O)
        N += "../";
    }
    return N += a.join("/"), t.query !== null && (N += "?" + t.query), t.fragment !== null && (N += "#" + t.fragment), N === "" && (N = "./"), N;
  }, s.removeDotSegments = (f) => {
    if (f.length === 0)
      return "";
    const L = f.split("/"), r = [];
    for (; L.length > 0; ) {
      const t = L.shift(), n = L.length === 0;
      if (t === ".") {
        n && r.push("");
        continue;
      }
      if (t === "..") {
        r.pop(), n && r.push("");
        continue;
      }
      r.push(t);
    }
    return f[0] === "/" && r.length > 0 && r[0] !== "" && r.unshift(""), r.length === 1 && r[0] === "" ? "/" : r.join("/");
  };
  const p = /^([A-Za-z][A-Za-z0-9+-.]*|_):[^\s]*$/;
  return s.isAbsolute = (f) => y.isString(f) && p.test(f), s.isRelative = (f) => y.isString(f), Le;
}
var Ae, xt;
function an() {
  if (xt) return Ae;
  xt = 1;
  const { parseLinkHeader: y, buildHeaders: s } = te(), { LINK_HEADER_CONTEXT: p } = tt(), f = ne(), L = $t(), { prependBase: r } = ie(), t = /(^|(\r\n))link:/i;
  Ae = ({
    secure: a,
    headers: b = {},
    xhr: N
  } = { headers: {} }) => {
    return b = s(b), new L().wrapLoader(u);
    async function u(l) {
      if (l.indexOf("http:") !== 0 && l.indexOf("https:") !== 0)
        throw new f(
          'URL could not be dereferenced; only "http" and "https" URLs are supported.',
          "jsonld.InvalidUrl",
          { code: "loading document failed", url: l }
        );
      if (a && l.indexOf("https") !== 0)
        throw new f(
          `URL could not be dereferenced; secure mode is enabled and the URL's scheme is not "https".`,
          "jsonld.InvalidUrl",
          { code: "loading document failed", url: l }
        );
      let w;
      try {
        w = await n(N, l, b);
      } catch (h) {
        throw new f(
          "URL could not be dereferenced, an error occurred.",
          "jsonld.LoadDocumentError",
          { code: "loading document failed", url: l, cause: h }
        );
      }
      if (w.status >= 400)
        throw new f(
          "URL could not be dereferenced: " + w.statusText,
          "jsonld.LoadDocumentError",
          {
            code: "loading document failed",
            url: l,
            httpStatusCode: w.status
          }
        );
      let _ = { contextUrl: null, documentUrl: l, document: w.response }, D = null;
      const H = w.getResponseHeader("Content-Type");
      let k;
      if (t.test(w.getAllResponseHeaders()) && (k = w.getResponseHeader("Link")), k && H !== "application/ld+json") {
        const h = y(k), e = h[p];
        if (Array.isArray(e))
          throw new f(
            "URL could not be dereferenced, it has more than one associated HTTP Link Header.",
            "jsonld.InvalidUrl",
            { code: "multiple context link headers", url: l }
          );
        e && (_.contextUrl = e.target), D = h.alternate, D && D.type == "application/ld+json" && !(H || "").match(/^application\/(\w*\+)?json$/) && (_ = await u(r(l, D.target)));
      }
      return _;
    }
  };
  function n(a, b, N) {
    a = a || XMLHttpRequest;
    const O = new a();
    return new Promise((u, l) => {
      O.onload = () => u(O), O.onerror = (w) => l(w), O.open("GET", b, !0);
      for (const w in N)
        O.setRequestHeader(w, N[w]);
      O.send();
    });
  }
  return Ae;
}
var Te, Nt;
function on() {
  if (Nt) return Te;
  Nt = 1;
  const y = an(), s = {};
  return Te = s, s.setupDocumentLoaders = function(p) {
    typeof XMLHttpRequest < "u" && (p.documentLoaders.xhr = y, p.useDocumentLoader("xhr"));
  }, s.setupGlobals = function(p) {
    typeof globalThis.JsonLdProcessor > "u" && Object.defineProperty(globalThis, "JsonLdProcessor", {
      writable: !0,
      enumerable: !1,
      configurable: !0,
      value: p.JsonLdProcessor
    });
  }, Te;
}
var ke, Et;
function ln() {
  return Et || (Et = 1, ke = function(y) {
    y.prototype[Symbol.iterator] = function* () {
      for (let s = this.head; s; s = s.next)
        yield s.value;
    };
  }), ke;
}
var Me, _t;
function cn() {
  if (_t) return Me;
  _t = 1, Me = y, y.Node = L, y.create = y;
  function y(r) {
    var t = this;
    if (t instanceof y || (t = new y()), t.tail = null, t.head = null, t.length = 0, r && typeof r.forEach == "function")
      r.forEach(function(b) {
        t.push(b);
      });
    else if (arguments.length > 0)
      for (var n = 0, a = arguments.length; n < a; n++)
        t.push(arguments[n]);
    return t;
  }
  y.prototype.removeNode = function(r) {
    if (r.list !== this)
      throw new Error("removing node which does not belong to this list");
    var t = r.next, n = r.prev;
    return t && (t.prev = n), n && (n.next = t), r === this.head && (this.head = t), r === this.tail && (this.tail = n), r.list.length--, r.next = null, r.prev = null, r.list = null, t;
  }, y.prototype.unshiftNode = function(r) {
    if (r !== this.head) {
      r.list && r.list.removeNode(r);
      var t = this.head;
      r.list = this, r.next = t, t && (t.prev = r), this.head = r, this.tail || (this.tail = r), this.length++;
    }
  }, y.prototype.pushNode = function(r) {
    if (r !== this.tail) {
      r.list && r.list.removeNode(r);
      var t = this.tail;
      r.list = this, r.prev = t, t && (t.next = r), this.tail = r, this.head || (this.head = r), this.length++;
    }
  }, y.prototype.push = function() {
    for (var r = 0, t = arguments.length; r < t; r++)
      p(this, arguments[r]);
    return this.length;
  }, y.prototype.unshift = function() {
    for (var r = 0, t = arguments.length; r < t; r++)
      f(this, arguments[r]);
    return this.length;
  }, y.prototype.pop = function() {
    if (this.tail) {
      var r = this.tail.value;
      return this.tail = this.tail.prev, this.tail ? this.tail.next = null : this.head = null, this.length--, r;
    }
  }, y.prototype.shift = function() {
    if (this.head) {
      var r = this.head.value;
      return this.head = this.head.next, this.head ? this.head.prev = null : this.tail = null, this.length--, r;
    }
  }, y.prototype.forEach = function(r, t) {
    t = t || this;
    for (var n = this.head, a = 0; n !== null; a++)
      r.call(t, n.value, a, this), n = n.next;
  }, y.prototype.forEachReverse = function(r, t) {
    t = t || this;
    for (var n = this.tail, a = this.length - 1; n !== null; a--)
      r.call(t, n.value, a, this), n = n.prev;
  }, y.prototype.get = function(r) {
    for (var t = 0, n = this.head; n !== null && t < r; t++)
      n = n.next;
    if (t === r && n !== null)
      return n.value;
  }, y.prototype.getReverse = function(r) {
    for (var t = 0, n = this.tail; n !== null && t < r; t++)
      n = n.prev;
    if (t === r && n !== null)
      return n.value;
  }, y.prototype.map = function(r, t) {
    t = t || this;
    for (var n = new y(), a = this.head; a !== null; )
      n.push(r.call(t, a.value, this)), a = a.next;
    return n;
  }, y.prototype.mapReverse = function(r, t) {
    t = t || this;
    for (var n = new y(), a = this.tail; a !== null; )
      n.push(r.call(t, a.value, this)), a = a.prev;
    return n;
  }, y.prototype.reduce = function(r, t) {
    var n, a = this.head;
    if (arguments.length > 1)
      n = t;
    else if (this.head)
      a = this.head.next, n = this.head.value;
    else
      throw new TypeError("Reduce of empty list with no initial value");
    for (var b = 0; a !== null; b++)
      n = r(n, a.value, b), a = a.next;
    return n;
  }, y.prototype.reduceReverse = function(r, t) {
    var n, a = this.tail;
    if (arguments.length > 1)
      n = t;
    else if (this.tail)
      a = this.tail.prev, n = this.tail.value;
    else
      throw new TypeError("Reduce of empty list with no initial value");
    for (var b = this.length - 1; a !== null; b--)
      n = r(n, a.value, b), a = a.prev;
    return n;
  }, y.prototype.toArray = function() {
    for (var r = new Array(this.length), t = 0, n = this.head; n !== null; t++)
      r[t] = n.value, n = n.next;
    return r;
  }, y.prototype.toArrayReverse = function() {
    for (var r = new Array(this.length), t = 0, n = this.tail; n !== null; t++)
      r[t] = n.value, n = n.prev;
    return r;
  }, y.prototype.slice = function(r, t) {
    t = t || this.length, t < 0 && (t += this.length), r = r || 0, r < 0 && (r += this.length);
    var n = new y();
    if (t < r || t < 0)
      return n;
    r < 0 && (r = 0), t > this.length && (t = this.length);
    for (var a = 0, b = this.head; b !== null && a < r; a++)
      b = b.next;
    for (; b !== null && a < t; a++, b = b.next)
      n.push(b.value);
    return n;
  }, y.prototype.sliceReverse = function(r, t) {
    t = t || this.length, t < 0 && (t += this.length), r = r || 0, r < 0 && (r += this.length);
    var n = new y();
    if (t < r || t < 0)
      return n;
    r < 0 && (r = 0), t > this.length && (t = this.length);
    for (var a = this.length, b = this.tail; b !== null && a > t; a--)
      b = b.prev;
    for (; b !== null && a > r; a--, b = b.prev)
      n.push(b.value);
    return n;
  }, y.prototype.splice = function(r, t, ...n) {
    r > this.length && (r = this.length - 1), r < 0 && (r = this.length + r);
    for (var a = 0, b = this.head; b !== null && a < r; a++)
      b = b.next;
    for (var N = [], a = 0; b && a < t; a++)
      N.push(b.value), b = this.removeNode(b);
    b === null && (b = this.tail), b !== this.head && b !== this.tail && (b = b.prev);
    for (var a = 0; a < n.length; a++)
      b = s(this, b, n[a]);
    return N;
  }, y.prototype.reverse = function() {
    for (var r = this.head, t = this.tail, n = r; n !== null; n = n.prev) {
      var a = n.prev;
      n.prev = n.next, n.next = a;
    }
    return this.head = t, this.tail = r, this;
  };
  function s(r, t, n) {
    var a = t === r.head ? new L(n, null, t, r) : new L(n, t, t.next, r);
    return a.next === null && (r.tail = a), a.prev === null && (r.head = a), r.length++, a;
  }
  function p(r, t) {
    r.tail = new L(t, r.tail, null, r), r.head || (r.head = r.tail), r.length++;
  }
  function f(r, t) {
    r.head = new L(t, null, r.head, r), r.tail || (r.tail = r.head), r.length++;
  }
  function L(r, t, n, a) {
    if (!(this instanceof L))
      return new L(r, t, n, a);
    this.list = a, this.value = r, t ? (t.next = this, this.prev = t) : this.prev = null, n ? (n.prev = this, this.next = n) : this.next = null;
  }
  try {
    ln()(y);
  } catch {
  }
  return Me;
}
var qe, jt;
function Xt() {
  if (jt) return qe;
  jt = 1;
  const y = cn(), s = Symbol("max"), p = Symbol("length"), f = Symbol("lengthCalculator"), L = Symbol("allowStale"), r = Symbol("maxAge"), t = Symbol("dispose"), n = Symbol("noDisposeOnSet"), a = Symbol("lruList"), b = Symbol("cache"), N = Symbol("updateAgeOnGet"), O = () => 1;
  class u {
    constructor(e) {
      if (typeof e == "number" && (e = { max: e }), e || (e = {}), e.max && (typeof e.max != "number" || e.max < 0))
        throw new TypeError("max must be a non-negative number");
      this[s] = e.max || 1 / 0;
      const i = e.length || O;
      if (this[f] = typeof i != "function" ? O : i, this[L] = e.stale || !1, e.maxAge && typeof e.maxAge != "number")
        throw new TypeError("maxAge must be a number");
      this[r] = e.maxAge || 0, this[t] = e.dispose, this[n] = e.noDisposeOnSet || !1, this[N] = e.updateAgeOnGet || !1, this.reset();
    }
    // resize the cache when the max changes.
    set max(e) {
      if (typeof e != "number" || e < 0)
        throw new TypeError("max must be a non-negative number");
      this[s] = e || 1 / 0, _(this);
    }
    get max() {
      return this[s];
    }
    set allowStale(e) {
      this[L] = !!e;
    }
    get allowStale() {
      return this[L];
    }
    set maxAge(e) {
      if (typeof e != "number")
        throw new TypeError("maxAge must be a non-negative number");
      this[r] = e, _(this);
    }
    get maxAge() {
      return this[r];
    }
    // resize the cache when the lengthCalculator changes.
    set lengthCalculator(e) {
      typeof e != "function" && (e = O), e !== this[f] && (this[f] = e, this[p] = 0, this[a].forEach((i) => {
        i.length = this[f](i.value, i.key), this[p] += i.length;
      })), _(this);
    }
    get lengthCalculator() {
      return this[f];
    }
    get length() {
      return this[p];
    }
    get itemCount() {
      return this[a].length;
    }
    rforEach(e, i) {
      i = i || this;
      for (let c = this[a].tail; c !== null; ) {
        const j = c.prev;
        k(this, e, c, i), c = j;
      }
    }
    forEach(e, i) {
      i = i || this;
      for (let c = this[a].head; c !== null; ) {
        const j = c.next;
        k(this, e, c, i), c = j;
      }
    }
    keys() {
      return this[a].toArray().map((e) => e.key);
    }
    values() {
      return this[a].toArray().map((e) => e.value);
    }
    reset() {
      this[t] && this[a] && this[a].length && this[a].forEach((e) => this[t](e.key, e.value)), this[b] = /* @__PURE__ */ new Map(), this[a] = new y(), this[p] = 0;
    }
    dump() {
      return this[a].map((e) => w(this, e) ? !1 : {
        k: e.key,
        v: e.value,
        e: e.now + (e.maxAge || 0)
      }).toArray().filter((e) => e);
    }
    dumpLru() {
      return this[a];
    }
    set(e, i, c) {
      if (c = c || this[r], c && typeof c != "number")
        throw new TypeError("maxAge must be a number");
      const j = c ? Date.now() : 0, d = this[f](i, e);
      if (this[b].has(e)) {
        if (d > this[s])
          return D(this, this[b].get(e)), !1;
        const J = this[b].get(e).value;
        return this[t] && (this[n] || this[t](e, J.value)), J.now = j, J.maxAge = c, J.value = i, this[p] += d - J.length, J.length = d, this.get(e), _(this), !0;
      }
      const x = new H(e, i, d, j, c);
      return x.length > this[s] ? (this[t] && this[t](e, i), !1) : (this[p] += x.length, this[a].unshift(x), this[b].set(e, this[a].head), _(this), !0);
    }
    has(e) {
      if (!this[b].has(e)) return !1;
      const i = this[b].get(e).value;
      return !w(this, i);
    }
    get(e) {
      return l(this, e, !0);
    }
    peek(e) {
      return l(this, e, !1);
    }
    pop() {
      const e = this[a].tail;
      return e ? (D(this, e), e.value) : null;
    }
    del(e) {
      D(this, this[b].get(e));
    }
    load(e) {
      this.reset();
      const i = Date.now();
      for (let c = e.length - 1; c >= 0; c--) {
        const j = e[c], d = j.e || 0;
        if (d === 0)
          this.set(j.k, j.v);
        else {
          const x = d - i;
          x > 0 && this.set(j.k, j.v, x);
        }
      }
    }
    prune() {
      this[b].forEach((e, i) => l(this, i, !1));
    }
  }
  const l = (h, e, i) => {
    const c = h[b].get(e);
    if (c) {
      const j = c.value;
      if (w(h, j)) {
        if (D(h, c), !h[L])
          return;
      } else
        i && (h[N] && (c.value.now = Date.now()), h[a].unshiftNode(c));
      return j.value;
    }
  }, w = (h, e) => {
    if (!e || !e.maxAge && !h[r])
      return !1;
    const i = Date.now() - e.now;
    return e.maxAge ? i > e.maxAge : h[r] && i > h[r];
  }, _ = (h) => {
    if (h[p] > h[s])
      for (let e = h[a].tail; h[p] > h[s] && e !== null; ) {
        const i = e.prev;
        D(h, e), e = i;
      }
  }, D = (h, e) => {
    if (e) {
      const i = e.value;
      h[t] && h[t](i.key, i.value), h[p] -= i.length, h[b].delete(i.key), h[a].removeNode(e);
    }
  };
  class H {
    constructor(e, i, c, j, d) {
      this.key = e, this.value = i, this.length = c, this.now = j, this.maxAge = d || 0;
    }
  }
  const k = (h, e, i, c) => {
    let j = i.value;
    w(h, j) && (D(h, i), h[L] || (j = void 0)), j && e.call(c, j.value, j.key, h);
  };
  return qe = u, qe;
}
var Je, St;
function un() {
  if (St) return Je;
  St = 1;
  const y = Xt(), s = 10;
  return Je = class {
    /**
     * Creates a ResolvedContext.
     *
     * @param document the context document.
     */
    constructor({ document: f }) {
      this.document = f, this.cache = new y({ max: s });
    }
    getProcessed(f) {
      return this.cache.get(f);
    }
    setProcessed(f, L) {
      this.cache.set(f, L);
    }
  }, Je;
}
var Fe, Rt;
function dn() {
  if (Rt) return Fe;
  Rt = 1;
  const {
    isArray: y,
    isObject: s,
    isString: p
  } = ee(), {
    asArray: f
  } = te(), { prependBase: L } = ie(), r = ne(), t = un(), n = 10;
  Fe = class {
    /**
     * Creates a ContextResolver.
     *
     * @param sharedCache a shared LRU cache with `get` and `set` APIs.
     */
    constructor({ sharedCache: O }) {
      this.perOpCache = /* @__PURE__ */ new Map(), this.sharedCache = O;
    }
    async resolve({
      activeCtx: O,
      context: u,
      documentLoader: l,
      base: w,
      cycles: _ = /* @__PURE__ */ new Set()
    }) {
      u && s(u) && u["@context"] && (u = u["@context"]), u = f(u);
      const D = [];
      for (const H of u) {
        if (p(H)) {
          let e = this._get(H);
          e || (e = await this._resolveRemoteContext(
            { activeCtx: O, url: H, documentLoader: l, base: w, cycles: _ }
          )), y(e) ? D.push(...e) : D.push(e);
          continue;
        }
        if (H === null) {
          D.push(new t({ document: null }));
          continue;
        }
        s(H) || a(u);
        const k = JSON.stringify(H);
        let h = this._get(k);
        h || (h = new t({ document: H }), this._cacheResolvedContext({ key: k, resolved: h, tag: "static" })), D.push(h);
      }
      return D;
    }
    _get(O) {
      let u = this.perOpCache.get(O);
      if (!u) {
        const l = this.sharedCache.get(O);
        l && (u = l.get("static"), u && this.perOpCache.set(O, u));
      }
      return u;
    }
    _cacheResolvedContext({ key: O, resolved: u, tag: l }) {
      if (this.perOpCache.set(O, u), l !== void 0) {
        let w = this.sharedCache.get(O);
        w || (w = /* @__PURE__ */ new Map(), this.sharedCache.set(O, w)), w.set(l, u);
      }
      return u;
    }
    async _resolveRemoteContext({ activeCtx: O, url: u, documentLoader: l, base: w, cycles: _ }) {
      u = L(w, u);
      const { context: D, remoteDoc: H } = await this._fetchContext(
        { activeCtx: O, url: u, documentLoader: l, cycles: _ }
      );
      w = H.documentUrl || u, b({ context: D, base: w });
      const k = await this.resolve(
        { activeCtx: O, context: D, documentLoader: l, base: w, cycles: _ }
      );
      return this._cacheResolvedContext({ key: u, resolved: k, tag: H.tag }), k;
    }
    async _fetchContext({ activeCtx: O, url: u, documentLoader: l, cycles: w }) {
      if (w.size > n)
        throw new r(
          "Maximum number of @context URLs exceeded.",
          "jsonld.ContextUrlError",
          {
            code: O.processingMode === "json-ld-1.0" ? "loading remote context failed" : "context overflow",
            max: n
          }
        );
      if (w.has(u))
        throw new r(
          "Cyclical @context URLs detected.",
          "jsonld.ContextUrlError",
          {
            code: O.processingMode === "json-ld-1.0" ? "recursive context inclusion" : "context overflow",
            url: u
          }
        );
      w.add(u);
      let _, D;
      try {
        D = await l(u), _ = D.document || null, p(_) && (_ = JSON.parse(_));
      } catch (H) {
        throw new r(
          `Dereferencing a URL did not result in a valid JSON-LD object. Possible causes are an inaccessible URL perhaps due to a same-origin policy (ensure the server uses CORS if you are using client-side JavaScript), too many redirects, a non-JSON response, or more than one HTTP Link Header was provided for a remote context. URL: "${u}".`,
          "jsonld.InvalidUrl",
          { code: "loading remote context failed", url: u, cause: H }
        );
      }
      if (!s(_))
        throw new r(
          `Dereferencing a URL did not result in a JSON object. The response was valid JSON, but it was not a JSON object. URL: "${u}".`,
          "jsonld.InvalidUrl",
          { code: "invalid remote context", url: u }
        );
      return "@context" in _ ? _ = { "@context": _["@context"] } : _ = { "@context": {} }, D.contextUrl && (y(_["@context"]) || (_["@context"] = [_["@context"]]), _["@context"].push(D.contextUrl)), { context: _, remoteDoc: D };
    }
  };
  function a(N) {
    throw new r(
      "Invalid JSON-LD syntax; @context must be an object.",
      "jsonld.SyntaxError",
      {
        code: "invalid local context",
        context: N
      }
    );
  }
  function b({ context: N, base: O }) {
    if (!N)
      return;
    const u = N["@context"];
    if (p(u)) {
      N["@context"] = L(O, u);
      return;
    }
    if (y(u)) {
      for (let l = 0; l < u.length; ++l) {
        const w = u[l];
        if (p(w)) {
          u[l] = L(O, w);
          continue;
        }
        s(w) && b({ context: { "@context": w }, base: O });
      }
      return;
    }
    if (s(u))
      for (const l in u)
        b({ context: u[l], base: O });
  }
  return Fe;
}
var He, Ot;
function fn() {
  return Ot || (Ot = 1, He = et().NQuads), He;
}
var Pe, Dt;
function ae() {
  if (Dt) return Pe;
  Dt = 1;
  const y = ne(), {
    isArray: s
  } = ee(), {
    asArray: p
  } = te(), f = {};
  Pe = f, f.defaultEventHandler = null, f.setupEventHandler = ({ options: t = {} }) => {
    const n = [].concat(
      t.safe ? f.safeEventHandler : [],
      t.eventHandler ? p(t.eventHandler) : [],
      f.defaultEventHandler ? f.defaultEventHandler : []
    );
    return n.length === 0 ? null : n;
  }, f.handleEvent = ({
    event: t,
    options: n
  }) => {
    L({ event: t, handlers: n.eventHandler });
  };
  function L({ event: t, handlers: n }) {
    let a = !0;
    for (let b = 0; a && b < n.length; ++b) {
      a = !1;
      const N = n[b];
      if (s(N))
        a = L({ event: t, handlers: N });
      else if (typeof N == "function")
        N({ event: t, next: () => {
          a = !0;
        } });
      else if (typeof N == "object")
        t.code in N ? N[t.code]({ event: t, next: () => {
          a = !0;
        } }) : a = !0;
      else
        throw new y(
          "Invalid event handler.",
          "jsonld.InvalidEventHandler",
          { event: t }
        );
    }
    return a;
  }
  const r = /* @__PURE__ */ new Set([
    "empty object",
    "free-floating scalar",
    "invalid @language value",
    "invalid property",
    // NOTE: spec edge case
    "null @id value",
    "null @value value",
    "object with only @id",
    "object with only @language",
    "object with only @list",
    "object with only @value",
    "relative @id reference",
    "relative @type reference",
    "relative @vocab reference",
    "reserved @id value",
    "reserved @reverse value",
    "reserved term",
    // toRDF
    "blank node predicate",
    "relative graph reference",
    "relative object reference",
    "relative predicate reference",
    "relative subject reference",
    // toRDF / fromRDF
    "rdfDirection not set"
  ]);
  return f.safeEventHandler = function({ event: n, next: a }) {
    if (n.level === "warning" && r.has(n.code))
      throw new y(
        "Safe mode validation error.",
        "jsonld.ValidationError",
        { event: n }
      );
    a();
  }, f.logEventHandler = function({ event: n, next: a }) {
    console.log(`EVENT: ${n.message}`, { event: n }), a();
  }, f.logWarningEventHandler = function({ event: n, next: a }) {
    n.level === "warning" && console.warn(`WARNING: ${n.message}`, { event: n }), a();
  }, f.unhandledEventHandler = function({ event: n }) {
    throw new y(
      "No handler for event.",
      "jsonld.UnhandledEvent",
      { event: n }
    );
  }, f.setDefaultEventHandler = function({ eventHandler: t } = {}) {
    f.defaultEventHandler = t ? p(t) : null;
  }, Pe;
}
var Ue, Lt;
function se() {
  if (Lt) return Ue;
  Lt = 1;
  const y = te(), s = ne(), {
    isArray: p,
    isObject: f,
    isString: L,
    isUndefined: r
  } = ee(), {
    isAbsolute: t,
    isRelative: n,
    prependBase: a
  } = ie(), {
    handleEvent: b
  } = ae(), {
    REGEX_BCP47: N,
    REGEX_KEYWORD: O,
    asArray: u,
    compareShortestLeast: l
  } = te(), w = /* @__PURE__ */ new Map(), _ = 1e4, D = {};
  Ue = D, D.process = async ({
    activeCtx: h,
    localCtx: e,
    options: i,
    propagate: c = !0,
    overrideProtected: j = !1,
    cycles: d = /* @__PURE__ */ new Set()
  }) => {
    if (f(e) && "@context" in e && p(e["@context"]) && (e = e["@context"]), u(e).length === 0)
      return h;
    const m = [], J = [
      ({ event: F, next: o }) => {
        m.push(F), o();
      }
    ];
    i.eventHandler && J.push(i.eventHandler);
    const M = i;
    i = { ...i, eventHandler: J };
    const E = await i.contextResolver.resolve({
      activeCtx: h,
      context: e,
      documentLoader: i.documentLoader,
      base: i.base
    });
    f(E[0].document) && typeof E[0].document["@propagate"] == "boolean" && (c = E[0].document["@propagate"]);
    let g = h;
    !c && !g.previousContext && (g = g.clone(), g.previousContext = h);
    for (const F of E) {
      let { document: o } = F;
      if (h = g, o === null) {
        if (!j && Object.keys(h.protected).length !== 0)
          throw new s(
            "Tried to nullify a context with protected terms outside of a term definition.",
            "jsonld.SyntaxError",
            { code: "invalid context nullification" }
          );
        g = h = D.getInitialContext(i).clone();
        continue;
      }
      const T = F.getProcessed(h);
      if (T) {
        if (M.eventHandler)
          for (const q of T.events)
            b({ event: q, options: M });
        g = h = T.context;
        continue;
      }
      if (f(o) && "@context" in o && (o = o["@context"]), !f(o))
        throw new s(
          "Invalid JSON-LD syntax; @context must be an object.",
          "jsonld.SyntaxError",
          { code: "invalid local context", context: o }
        );
      g = g.clone();
      const A = /* @__PURE__ */ new Map();
      if ("@version" in o) {
        if (o["@version"] !== 1.1)
          throw new s(
            "Unsupported JSON-LD version: " + o["@version"],
            "jsonld.UnsupportedVersion",
            { code: "invalid @version value", context: o }
          );
        if (h.processingMode && h.processingMode === "json-ld-1.0")
          throw new s(
            "@version: " + o["@version"] + " not compatible with " + h.processingMode,
            "jsonld.ProcessingModeConflict",
            { code: "processing mode conflict", context: o }
          );
        g.processingMode = "json-ld-1.1", g["@version"] = o["@version"], A.set("@version", !0);
      }
      if (g.processingMode = g.processingMode || h.processingMode, "@base" in o) {
        let q = o["@base"];
        if (!(q === null || t(q))) if (n(q))
          q = a(g["@base"], q);
        else
          throw new s(
            'Invalid JSON-LD syntax; the value of "@base" in a @context must be an absolute IRI, a relative IRI, or null.',
            "jsonld.SyntaxError",
            { code: "invalid base IRI", context: o }
          );
        g["@base"] = q, A.set("@base", !0);
      }
      if ("@vocab" in o) {
        const q = o["@vocab"];
        if (q === null)
          delete g["@vocab"];
        else if (L(q)) {
          if (!t(q) && D.processingMode(g, 1))
            throw new s(
              'Invalid JSON-LD syntax; the value of "@vocab" in a @context must be an absolute IRI.',
              "jsonld.SyntaxError",
              { code: "invalid vocab mapping", context: o }
            );
          {
            const v = H(
              g,
              q,
              { vocab: !0, base: !0 },
              void 0,
              void 0,
              i
            );
            t(v) || i.eventHandler && b({
              event: {
                type: ["JsonLdEvent"],
                code: "relative @vocab reference",
                level: "warning",
                message: "Relative @vocab reference found.",
                details: {
                  vocab: v
                }
              },
              options: i
            }), g["@vocab"] = v;
          }
        } else throw new s(
          'Invalid JSON-LD syntax; the value of "@vocab" in a @context must be a string or null.',
          "jsonld.SyntaxError",
          { code: "invalid vocab mapping", context: o }
        );
        A.set("@vocab", !0);
      }
      if ("@language" in o) {
        const q = o["@language"];
        if (q === null)
          delete g["@language"];
        else if (L(q))
          q.match(N) || i.eventHandler && b({
            event: {
              type: ["JsonLdEvent"],
              code: "invalid @language value",
              level: "warning",
              message: "@language value must be valid BCP47.",
              details: {
                language: q
              }
            },
            options: i
          }), g["@language"] = q.toLowerCase();
        else
          throw new s(
            'Invalid JSON-LD syntax; the value of "@language" in a @context must be a string or null.',
            "jsonld.SyntaxError",
            { code: "invalid default language", context: o }
          );
        A.set("@language", !0);
      }
      if ("@direction" in o) {
        const q = o["@direction"];
        if (h.processingMode === "json-ld-1.0")
          throw new s(
            "Invalid JSON-LD syntax; @direction not compatible with " + h.processingMode,
            "jsonld.SyntaxError",
            { code: "invalid context member", context: o }
          );
        if (q === null)
          delete g["@direction"];
        else {
          if (q !== "ltr" && q !== "rtl")
            throw new s(
              'Invalid JSON-LD syntax; the value of "@direction" in a @context must be null, "ltr", or "rtl".',
              "jsonld.SyntaxError",
              { code: "invalid base direction", context: o }
            );
          g["@direction"] = q;
        }
        A.set("@direction", !0);
      }
      if ("@propagate" in o) {
        const q = o["@propagate"];
        if (h.processingMode === "json-ld-1.0")
          throw new s(
            "Invalid JSON-LD syntax; @propagate not compatible with " + h.processingMode,
            "jsonld.SyntaxError",
            { code: "invalid context entry", context: o }
          );
        if (typeof q != "boolean")
          throw new s(
            "Invalid JSON-LD syntax; @propagate value must be a boolean.",
            "jsonld.SyntaxError",
            { code: "invalid @propagate value", context: e }
          );
        A.set("@propagate", !0);
      }
      if ("@import" in o) {
        const q = o["@import"];
        if (h.processingMode === "json-ld-1.0")
          throw new s(
            "Invalid JSON-LD syntax; @import not compatible with " + h.processingMode,
            "jsonld.SyntaxError",
            { code: "invalid context entry", context: o }
          );
        if (!L(q))
          throw new s(
            "Invalid JSON-LD syntax; @import must be a string.",
            "jsonld.SyntaxError",
            { code: "invalid @import value", context: e }
          );
        const v = await i.contextResolver.resolve({
          activeCtx: h,
          context: q,
          documentLoader: i.documentLoader,
          base: i.base
        });
        if (v.length !== 1)
          throw new s(
            "Invalid JSON-LD syntax; @import must reference a single context.",
            "jsonld.SyntaxError",
            { code: "invalid remote context", context: e }
          );
        const V = v[0].getProcessed(h);
        if (V)
          o = V;
        else {
          const P = v[0].document;
          if ("@import" in P)
            throw new s(
              "Invalid JSON-LD syntax: imported context must not include @import.",
              "jsonld.SyntaxError",
              { code: "invalid context entry", context: e }
            );
          for (const G in P)
            o.hasOwnProperty(G) || (o[G] = P[G]);
          v[0].setProcessed(h, o);
        }
        A.set("@import", !0);
      }
      A.set("@protected", o["@protected"] || !1);
      for (const q in o)
        if (D.createTermDefinition({
          activeCtx: g,
          localCtx: o,
          term: q,
          defined: A,
          options: i,
          overrideProtected: j
        }), f(o[q]) && "@context" in o[q]) {
          const v = o[q]["@context"];
          let V = !0;
          if (L(v)) {
            const P = a(i.base, v);
            d.has(P) ? V = !1 : d.add(P);
          }
          if (V)
            try {
              await D.process({
                activeCtx: g.clone(),
                localCtx: o[q]["@context"],
                overrideProtected: !0,
                options: i,
                cycles: d
              });
            } catch {
              throw new s(
                "Invalid JSON-LD syntax; invalid scoped context.",
                "jsonld.SyntaxError",
                {
                  code: "invalid scoped context",
                  context: o[q]["@context"],
                  term: q
                }
              );
            }
        }
      F.setProcessed(h, {
        context: g,
        events: m
      });
    }
    return g;
  }, D.createTermDefinition = ({
    activeCtx: h,
    localCtx: e,
    term: i,
    defined: c,
    options: j,
    overrideProtected: d = !1
  }) => {
    if (c.has(i)) {
      if (c.get(i))
        return;
      throw new s(
        "Cyclical context definition detected.",
        "jsonld.CyclicalContext",
        { code: "cyclic IRI mapping", context: e, term: i }
      );
    }
    c.set(i, !1);
    let x;
    if (e.hasOwnProperty(i) && (x = e[i]), i === "@type" && f(x) && (x["@container"] || "@set") === "@set" && D.processingMode(h, 1.1)) {
      const o = ["@container", "@id", "@protected"], T = Object.keys(x);
      if (T.length === 0 || T.some((A) => !o.includes(A)))
        throw new s(
          "Invalid JSON-LD syntax; keywords cannot be overridden.",
          "jsonld.SyntaxError",
          { code: "keyword redefinition", context: e, term: i }
        );
    } else {
      if (D.isKeyword(i))
        throw new s(
          "Invalid JSON-LD syntax; keywords cannot be overridden.",
          "jsonld.SyntaxError",
          { code: "keyword redefinition", context: e, term: i }
        );
      if (i.match(O)) {
        j.eventHandler && b({
          event: {
            type: ["JsonLdEvent"],
            code: "reserved term",
            level: "warning",
            message: 'Terms beginning with "@" are reserved for future use and dropped.',
            details: {
              term: i
            }
          },
          options: j
        });
        return;
      } else if (i === "")
        throw new s(
          "Invalid JSON-LD syntax; a term cannot be an empty string.",
          "jsonld.SyntaxError",
          { code: "invalid term definition", context: e }
        );
    }
    const m = h.mappings.get(i);
    h.mappings.has(i) && h.mappings.delete(i);
    let J = !1;
    if ((L(x) || x === null) && (J = !0, x = { "@id": x }), !f(x))
      throw new s(
        "Invalid JSON-LD syntax; @context term values must be strings or objects.",
        "jsonld.SyntaxError",
        { code: "invalid term definition", context: e }
      );
    const M = {};
    h.mappings.set(i, M), M.reverse = !1;
    const E = ["@container", "@id", "@language", "@reverse", "@type"];
    D.processingMode(h, 1.1) && E.push(
      "@context",
      "@direction",
      "@index",
      "@nest",
      "@prefix",
      "@protected"
    );
    for (const o in x)
      if (!E.includes(o))
        throw new s(
          "Invalid JSON-LD syntax; a term definition must not contain " + o,
          "jsonld.SyntaxError",
          { code: "invalid term definition", context: e }
        );
    const g = i.indexOf(":");
    if (M._termHasColon = g > 0, "@reverse" in x) {
      if ("@id" in x)
        throw new s(
          "Invalid JSON-LD syntax; a @reverse term definition must not contain @id.",
          "jsonld.SyntaxError",
          { code: "invalid reverse property", context: e }
        );
      if ("@nest" in x)
        throw new s(
          "Invalid JSON-LD syntax; a @reverse term definition must not contain @nest.",
          "jsonld.SyntaxError",
          { code: "invalid reverse property", context: e }
        );
      const o = x["@reverse"];
      if (!L(o))
        throw new s(
          "Invalid JSON-LD syntax; a @context @reverse value must be a string.",
          "jsonld.SyntaxError",
          { code: "invalid IRI mapping", context: e }
        );
      if (o.match(O)) {
        j.eventHandler && b({
          event: {
            type: ["JsonLdEvent"],
            code: "reserved @reverse value",
            level: "warning",
            message: '@reverse values beginning with "@" are reserved for future use and dropped.',
            details: {
              reverse: o
            }
          },
          options: j
        }), m ? h.mappings.set(i, m) : h.mappings.delete(i);
        return;
      }
      const T = H(
        h,
        o,
        { vocab: !0, base: !1 },
        e,
        c,
        j
      );
      if (!t(T))
        throw new s(
          "Invalid JSON-LD syntax; a @context @reverse value must be an absolute IRI or a blank node identifier.",
          "jsonld.SyntaxError",
          { code: "invalid IRI mapping", context: e }
        );
      M["@id"] = T, M.reverse = !0;
    } else if ("@id" in x) {
      let o = x["@id"];
      if (o && !L(o))
        throw new s(
          "Invalid JSON-LD syntax; a @context @id value must be an array of strings or a string.",
          "jsonld.SyntaxError",
          { code: "invalid IRI mapping", context: e }
        );
      if (o === null)
        M["@id"] = null;
      else if (!D.isKeyword(o) && o.match(O)) {
        j.eventHandler && b({
          event: {
            type: ["JsonLdEvent"],
            code: "reserved @id value",
            level: "warning",
            message: '@id values beginning with "@" are reserved for future use and dropped.',
            details: {
              id: o
            }
          },
          options: j
        }), m ? h.mappings.set(i, m) : h.mappings.delete(i);
        return;
      } else if (o !== i) {
        if (o = H(
          h,
          o,
          { vocab: !0, base: !1 },
          e,
          c,
          j
        ), !t(o) && !D.isKeyword(o))
          throw new s(
            "Invalid JSON-LD syntax; a @context @id value must be an absolute IRI, a blank node identifier, or a keyword.",
            "jsonld.SyntaxError",
            { code: "invalid IRI mapping", context: e }
          );
        if (i.match(/(?::[^:])|\//)) {
          const T = new Map(c).set(i, !0);
          if (H(
            h,
            i,
            { vocab: !0, base: !1 },
            e,
            T,
            j
          ) !== o)
            throw new s(
              "Invalid JSON-LD syntax; term in form of IRI must expand to definition.",
              "jsonld.SyntaxError",
              { code: "invalid IRI mapping", context: e }
            );
        }
        M["@id"] = o, M._prefix = J && !M._termHasColon && o.match(/[:\/\?#\[\]@]$/) !== null;
      }
    }
    if (!("@id" in M))
      if (M._termHasColon) {
        const o = i.substr(0, g);
        if (e.hasOwnProperty(o) && D.createTermDefinition({
          activeCtx: h,
          localCtx: e,
          term: o,
          defined: c,
          options: j
        }), h.mappings.has(o)) {
          const T = i.substr(g + 1);
          M["@id"] = h.mappings.get(o)["@id"] + T;
        } else
          M["@id"] = i;
      } else if (i === "@type")
        M["@id"] = i;
      else {
        if (!("@vocab" in h))
          throw new s(
            "Invalid JSON-LD syntax; @context terms must define an @id.",
            "jsonld.SyntaxError",
            { code: "invalid IRI mapping", context: e, term: i }
          );
        M["@id"] = h["@vocab"] + i;
      }
    if ((x["@protected"] === !0 || c.get("@protected") === !0 && x["@protected"] !== !1) && (h.protected[i] = !0, M.protected = !0), c.set(i, !0), "@type" in x) {
      let o = x["@type"];
      if (!L(o))
        throw new s(
          "Invalid JSON-LD syntax; an @context @type value must be a string.",
          "jsonld.SyntaxError",
          { code: "invalid type mapping", context: e }
        );
      if (o === "@json" || o === "@none") {
        if (D.processingMode(h, 1))
          throw new s(
            `Invalid JSON-LD syntax; an @context @type value must not be "${o}" in JSON-LD 1.0 mode.`,
            "jsonld.SyntaxError",
            { code: "invalid type mapping", context: e }
          );
      } else if (o !== "@id" && o !== "@vocab") {
        if (o = H(
          h,
          o,
          { vocab: !0, base: !1 },
          e,
          c,
          j
        ), !t(o))
          throw new s(
            "Invalid JSON-LD syntax; an @context @type value must be an absolute IRI.",
            "jsonld.SyntaxError",
            { code: "invalid type mapping", context: e }
          );
        if (o.indexOf("_:") === 0)
          throw new s(
            "Invalid JSON-LD syntax; an @context @type value must be an IRI, not a blank node identifier.",
            "jsonld.SyntaxError",
            { code: "invalid type mapping", context: e }
          );
      }
      M["@type"] = o;
    }
    if ("@container" in x) {
      const o = L(x["@container"]) ? [x["@container"]] : x["@container"] || [], T = ["@list", "@set", "@index", "@language"];
      let A = !0;
      const q = o.includes("@set");
      if (D.processingMode(h, 1.1)) {
        if (T.push("@graph", "@id", "@type"), o.includes("@list")) {
          if (o.length !== 1)
            throw new s(
              "Invalid JSON-LD syntax; @context @container with @list must have no other values",
              "jsonld.SyntaxError",
              { code: "invalid container mapping", context: e }
            );
        } else if (o.includes("@graph")) {
          if (o.some((v) => v !== "@graph" && v !== "@id" && v !== "@index" && v !== "@set"))
            throw new s(
              "Invalid JSON-LD syntax; @context @container with @graph must have no other values other than @id, @index, and @set",
              "jsonld.SyntaxError",
              { code: "invalid container mapping", context: e }
            );
        } else
          A &= o.length <= (q ? 2 : 1);
        if (o.includes("@type") && (M["@type"] = M["@type"] || "@id", !["@id", "@vocab"].includes(M["@type"])))
          throw new s(
            "Invalid JSON-LD syntax; container: @type requires @type to be @id or @vocab.",
            "jsonld.SyntaxError",
            { code: "invalid type mapping", context: e }
          );
      } else
        A &= !p(x["@container"]), A &= o.length <= 1;
      if (A &= o.every((v) => T.includes(v)), A &= !(q && o.includes("@list")), !A)
        throw new s(
          "Invalid JSON-LD syntax; @context @container value must be one of the following: " + T.join(", "),
          "jsonld.SyntaxError",
          { code: "invalid container mapping", context: e }
        );
      if (M.reverse && !o.every((v) => ["@index", "@set"].includes(v)))
        throw new s(
          "Invalid JSON-LD syntax; @context @container value for a @reverse type definition must be @index or @set.",
          "jsonld.SyntaxError",
          { code: "invalid reverse property", context: e }
        );
      M["@container"] = o;
    }
    if ("@index" in x) {
      if (!("@container" in x) || !M["@container"].includes("@index"))
        throw new s(
          `Invalid JSON-LD syntax; @index without @index in @container: "${x["@index"]}" on term "${i}".`,
          "jsonld.SyntaxError",
          { code: "invalid term definition", context: e }
        );
      if (!L(x["@index"]) || x["@index"].indexOf("@") === 0)
        throw new s(
          `Invalid JSON-LD syntax; @index must expand to an IRI: "${x["@index"]}" on term "${i}".`,
          "jsonld.SyntaxError",
          { code: "invalid term definition", context: e }
        );
      M["@index"] = x["@index"];
    }
    if ("@context" in x && (M["@context"] = x["@context"]), "@language" in x && !("@type" in x)) {
      let o = x["@language"];
      if (o !== null && !L(o))
        throw new s(
          "Invalid JSON-LD syntax; @context @language value must be a string or null.",
          "jsonld.SyntaxError",
          { code: "invalid language mapping", context: e }
        );
      o !== null && (o = o.toLowerCase()), M["@language"] = o;
    }
    if ("@prefix" in x) {
      if (i.match(/:|\//))
        throw new s(
          "Invalid JSON-LD syntax; @context @prefix used on a compact IRI term",
          "jsonld.SyntaxError",
          { code: "invalid term definition", context: e }
        );
      if (D.isKeyword(M["@id"]))
        throw new s(
          "Invalid JSON-LD syntax; keywords may not be used as prefixes",
          "jsonld.SyntaxError",
          { code: "invalid term definition", context: e }
        );
      if (typeof x["@prefix"] == "boolean")
        M._prefix = x["@prefix"] === !0;
      else
        throw new s(
          "Invalid JSON-LD syntax; @context value for @prefix must be boolean",
          "jsonld.SyntaxError",
          { code: "invalid @prefix value", context: e }
        );
    }
    if ("@direction" in x) {
      const o = x["@direction"];
      if (o !== null && o !== "ltr" && o !== "rtl")
        throw new s(
          'Invalid JSON-LD syntax; @direction value must be null, "ltr", or "rtl".',
          "jsonld.SyntaxError",
          { code: "invalid base direction", context: e }
        );
      M["@direction"] = o;
    }
    if ("@nest" in x) {
      const o = x["@nest"];
      if (!L(o) || o !== "@nest" && o.indexOf("@") === 0)
        throw new s(
          "Invalid JSON-LD syntax; @context @nest value must be a string which is not a keyword other than @nest.",
          "jsonld.SyntaxError",
          { code: "invalid @nest value", context: e }
        );
      M["@nest"] = o;
    }
    // disallow aliasing @context and @preserve
    const F = M["@id"];
    if (F === "@context" || F === "@preserve")
      throw new s(
        "Invalid JSON-LD syntax; @context and @preserve cannot be aliased.",
        "jsonld.SyntaxError",
        { code: "invalid keyword alias", context: e }
      );
    if (m && m.protected && !d && (h.protected[i] = !0, M.protected = !0, !k(m, M)))
      throw new s(
        "Invalid JSON-LD syntax; tried to redefine a protected term.",
        "jsonld.SyntaxError",
        { code: "protected term redefinition", context: e, term: i }
      );
  }, D.expandIri = (h, e, i, c) => H(
    h,
    e,
    i,
    void 0,
    void 0,
    c
  );
  function H(h, e, i, c, j, d) {
    if (e === null || !L(e) || D.isKeyword(e))
      return e;
    if (e.match(O))
      return null;
    if (c && c.hasOwnProperty(e) && j.get(e) !== !0 && D.createTermDefinition({
      activeCtx: h,
      localCtx: c,
      term: e,
      defined: j,
      options: d
    }), i = i || {}, i.vocab) {
      const m = h.mappings.get(e);
      if (m === null)
        return null;
      if (f(m) && "@id" in m)
        return m["@id"];
    }
    const x = e.indexOf(":");
    if (x > 0) {
      const m = e.substr(0, x), J = e.substr(x + 1);
      if (m === "_" || J.indexOf("//") === 0)
        return e;
      c && c.hasOwnProperty(m) && D.createTermDefinition({
        activeCtx: h,
        localCtx: c,
        term: m,
        defined: j,
        options: d
      });
      const M = h.mappings.get(m);
      if (M && M._prefix)
        return M["@id"] + J;
      if (t(e))
        return e;
    }
    if (i.vocab && "@vocab" in h)
      e = h["@vocab"] + e;
    else if (i.base) {
      let m, J;
      "@base" in h ? h["@base"] ? (J = a(d.base, h["@base"]), m = a(J, e)) : (J = h["@base"], m = e) : (J = d.base, m = a(d.base, e)), e = m;
    }
    return e;
  }
  D.getInitialContext = (h) => {
    const e = JSON.stringify({ processingMode: h.processingMode }), i = w.get(e);
    if (i)
      return i;
    const c = {
      processingMode: h.processingMode,
      mappings: /* @__PURE__ */ new Map(),
      inverse: null,
      getInverse: j,
      clone: m,
      revertToPreviousContext: J,
      protected: {}
    };
    return w.size === _ && w.clear(), w.set(e, c), c;
    function j() {
      const M = this;
      if (M.inverse)
        return M.inverse;
      const E = M.inverse = {}, g = M.fastCurieMap = {}, F = {}, o = (M["@language"] || "@none").toLowerCase(), T = M["@direction"], A = M.mappings, q = [...A.keys()].sort(l);
      for (const v of q) {
        const V = A.get(v);
        if (V === null)
          continue;
        let P = V["@container"] || "@none";
        if (P = [].concat(P).sort().join(""), V["@id"] === null)
          continue;
        const G = u(V["@id"]);
        for (const X of G) {
          let R = E[X];
          const I = D.isKeyword(X);
          if (R)
            !I && !V._termHasColon && F[X].push(v);
          else if (E[X] = R = {}, !I && !V._termHasColon) {
            F[X] = [v];
            const S = { iri: X, terms: F[X] };
            X[0] in g ? g[X[0]].push(S) : g[X[0]] = [S];
          }
          if (R[P] || (R[P] = {
            "@language": {},
            "@type": {},
            "@any": {}
          }), R = R[P], x(v, R["@any"], "@none"), V.reverse)
            x(v, R["@type"], "@reverse");
          else if (V["@type"] === "@none")
            x(v, R["@any"], "@none"), x(v, R["@language"], "@none"), x(v, R["@type"], "@none");
          else if ("@type" in V)
            x(v, R["@type"], V["@type"]);
          else if ("@language" in V && "@direction" in V) {
            const S = V["@language"], B = V["@direction"];
            S && B ? x(
              v,
              R["@language"],
              `${S}_${B}`.toLowerCase()
            ) : S ? x(v, R["@language"], S.toLowerCase()) : B ? x(v, R["@language"], `_${B}`) : x(v, R["@language"], "@null");
          } else "@language" in V ? x(
            v,
            R["@language"],
            (V["@language"] || "@null").toLowerCase()
          ) : "@direction" in V ? V["@direction"] ? x(
            v,
            R["@language"],
            `_${V["@direction"]}`
          ) : x(v, R["@language"], "@none") : T ? (x(v, R["@language"], `_${T}`), x(v, R["@language"], "@none"), x(v, R["@type"], "@none")) : (x(v, R["@language"], o), x(v, R["@language"], "@none"), x(v, R["@type"], "@none"));
        }
      }
      for (const v in g)
        d(g, v, 1);
      return E;
    }
    function d(M, E, g) {
      const F = M[E], o = M[E] = {};
      let T, A;
      for (const q of F)
        T = q.iri, g >= T.length ? A = "" : A = T[g], A in o ? o[A].push(q) : o[A] = [q];
      for (const q in o)
        q !== "" && d(o, q, g + 1);
    }
    function x(M, E, g) {
      E.hasOwnProperty(g) || (E[g] = M);
    }
    function m() {
      const M = {};
      return M.mappings = y.clone(this.mappings), M.clone = this.clone, M.inverse = null, M.getInverse = this.getInverse, M.protected = y.clone(this.protected), this.previousContext && (M.previousContext = this.previousContext.clone()), M.revertToPreviousContext = this.revertToPreviousContext, "@base" in this && (M["@base"] = this["@base"]), "@language" in this && (M["@language"] = this["@language"]), "@vocab" in this && (M["@vocab"] = this["@vocab"]), M;
    }
    function J() {
      return this.previousContext ? this.previousContext.clone() : this;
    }
  }, D.getContextValue = (h, e, i) => {
    if (e === null)
      return i === "@context" ? void 0 : null;
    if (h.mappings.has(e)) {
      const c = h.mappings.get(e);
      if (r(i))
        return c;
      if (c.hasOwnProperty(i))
        return c[i];
    }
    if (i === "@language" && i in h || i === "@direction" && i in h)
      return h[i];
    if (i !== "@context")
      return null;
  }, D.processingMode = (h, e) => e.toString() >= "1.1" ? !h.processingMode || h.processingMode >= "json-ld-" + e.toString() : h.processingMode === "json-ld-1.0", D.isKeyword = (h) => {
    if (!L(h) || h[0] !== "@")
      return !1;
    switch (h) {
      case "@base":
      case "@container":
      case "@context":
      case "@default":
      case "@direction":
      case "@embed":
      case "@explicit":
      case "@graph":
      case "@id":
      case "@included":
      case "@index":
      case "@json":
      case "@language":
      case "@list":
      case "@nest":
      case "@none":
      case "@omitDefault":
      case "@prefix":
      case "@preserve":
      case "@protected":
      case "@requireAll":
      case "@reverse":
      case "@set":
      case "@type":
      case "@value":
      case "@version":
      case "@vocab":
        return !0;
    }
    return !1;
  };
  function k(h, e) {
    if (!(h && typeof h == "object") || !(e && typeof e == "object"))
      return h === e;
    const i = Array.isArray(h);
    if (i !== Array.isArray(e))
      return !1;
    if (i) {
      if (h.length !== e.length)
        return !1;
      for (let d = 0; d < h.length; ++d)
        if (!k(h[d], e[d]))
          return !1;
      return !0;
    }
    const c = Object.keys(h), j = Object.keys(e);
    if (c.length !== j.length)
      return !1;
    for (const d in h) {
      let x = h[d], m = e[d];
      if (d === "@container" && Array.isArray(x) && Array.isArray(m) && (x = x.slice().sort(), m = m.slice().sort()), !k(x, m))
        return !1;
    }
    return !0;
  }
  return Ue;
}
var Be, At;
function hn() {
  if (At) return Be;
  At = 1;
  const y = ne(), {
    isArray: s,
    isObject: p,
    isEmptyObject: f,
    isString: L,
    isUndefined: r
  } = ee(), {
    isList: t,
    isValue: n,
    isGraph: a,
    isSubject: b
  } = re(), {
    expandIri: N,
    getContextValue: O,
    isKeyword: u,
    process: l,
    processingMode: w
  } = se(), {
    isAbsolute: _
  } = ie(), {
    REGEX_BCP47: D,
    REGEX_KEYWORD: H,
    addValue: k,
    asArray: h,
    getValues: e,
    validateTypeValue: i
  } = te(), {
    handleEvent: c
  } = ae(), j = {};
  Be = j, j.expand = async ({
    activeCtx: E,
    activeProperty: g = null,
    element: F,
    options: o = {},
    insideList: T = !1,
    insideIndex: A = !1,
    typeScopedContext: q = null
  }) => {
    if (F == null)
      return null;
    if (g === "@default" && (o = Object.assign({}, o, { isFrame: !1 })), !s(F) && !p(F))
      return !T && (g === null || N(
        E,
        g,
        { vocab: !0 },
        o
      ) === "@graph") ? (o.eventHandler && c({
        event: {
          type: ["JsonLdEvent"],
          code: "free-floating scalar",
          level: "warning",
          message: "Dropping free-floating scalar not in a list.",
          details: {
            value: F
            //activeProperty
            //insideList
          }
        },
        options: o
      }), null) : m({ activeCtx: E, activeProperty: g, value: F, options: o });
    if (s(F)) {
      let S = [];
      const B = O(
        E,
        g,
        "@container"
      ) || [];
      T = T || B.includes("@list");
      for (let $ = 0; $ < F.length; ++$) {
        let U = await j.expand({
          activeCtx: E,
          activeProperty: g,
          element: F[$],
          options: o,
          insideIndex: A,
          typeScopedContext: q
        });
        T && s(U) && (U = { "@list": U }), U !== null && (s(U) ? S = S.concat(U) : S.push(U));
      }
      return S;
    }
    const v = N(
      E,
      g,
      { vocab: !0 },
      o
    ), V = O(E, g, "@context");
    q = q || (E.previousContext ? E : null);
    let P = Object.keys(F).sort(), G = !A;
    if (G && q && P.length <= 2 && !P.includes("@context"))
      for (const S of P) {
        const B = N(
          q,
          S,
          { vocab: !0 },
          o
        );
        if (B === "@value") {
          G = !1, E = q;
          break;
        }
        if (B === "@id" && P.length === 1) {
          G = !1;
          break;
        }
      }
    G && (E = E.revertToPreviousContext()), r(V) || (E = await l({
      activeCtx: E,
      localCtx: V,
      propagate: !0,
      overrideProtected: !0,
      options: o
    })), "@context" in F && (E = await l(
      { activeCtx: E, localCtx: F["@context"], options: o }
    )), q = E;
    let X = null;
    for (const S of P)
      if (N(E, S, { vocab: !0 }, o) === "@type") {
        X = X || S;
        const $ = F[S], U = Array.isArray($) ? $.length > 1 ? $.slice().sort() : $ : [$];
        for (const Q of U) {
          const W = O(q, Q, "@context");
          r(W) || (E = await l({
            activeCtx: E,
            localCtx: W,
            options: o,
            propagate: !1
          }));
        }
      }
    let R = {};
    await x({
      activeCtx: E,
      activeProperty: g,
      expandedActiveProperty: v,
      element: F,
      expandedParent: R,
      options: o,
      insideList: T,
      typeKey: X,
      typeScopedContext: q
    }), P = Object.keys(R);
    let I = P.length;
    if ("@value" in R) {
      if ("@type" in R && ("@language" in R || "@direction" in R))
        throw new y(
          'Invalid JSON-LD syntax; an element containing "@value" may not contain both "@type" and either "@language" or "@direction".',
          "jsonld.SyntaxError",
          { code: "invalid value object", element: R }
        );
      let S = I - 1;
      if ("@type" in R && (S -= 1), "@index" in R && (S -= 1), "@language" in R && (S -= 1), "@direction" in R && (S -= 1), S !== 0)
        throw new y(
          'Invalid JSON-LD syntax; an element containing "@value" may only have an "@index" property and either "@type" or either or both "@language" or "@direction".',
          "jsonld.SyntaxError",
          { code: "invalid value object", element: R }
        );
      const B = R["@value"] === null ? [] : h(R["@value"]), $ = e(R, "@type");
      if (!(w(E, 1.1) && $.includes("@json") && $.length === 1)) if (B.length === 0)
        o.eventHandler && c({
          event: {
            type: ["JsonLdEvent"],
            code: "null @value value",
            level: "warning",
            message: "Dropping null @value value.",
            details: {
              value: R
            }
          },
          options: o
        }), R = null;
      else {
        if (!B.every((U) => L(U) || f(U)) && "@language" in R)
          throw new y(
            "Invalid JSON-LD syntax; only strings may be language-tagged.",
            "jsonld.SyntaxError",
            { code: "invalid language-tagged value", element: R }
          );
        if (!$.every((U) => _(U) && !(L(U) && U.indexOf("_:") === 0) || f(U)))
          throw new y(
            'Invalid JSON-LD syntax; an element containing "@value" and "@type" must have an absolute IRI for the value of "@type".',
            "jsonld.SyntaxError",
            { code: "invalid typed value", element: R }
          );
      }
    } else if ("@type" in R && !s(R["@type"]))
      R["@type"] = [R["@type"]];
    else if ("@set" in R || "@list" in R) {
      if (I > 1 && !(I === 2 && "@index" in R))
        throw new y(
          'Invalid JSON-LD syntax; if an element has the property "@set" or "@list", then it can have at most one other property that is "@index".',
          "jsonld.SyntaxError",
          { code: "invalid set or list object", element: R }
        );
      "@set" in R && (R = R["@set"], P = Object.keys(R), I = P.length);
    } else I === 1 && "@language" in R && (o.eventHandler && c({
      event: {
        type: ["JsonLdEvent"],
        code: "object with only @language",
        level: "warning",
        message: "Dropping object with only @language.",
        details: {
          value: R
        }
      },
      options: o
    }), R = null);
    return p(R) && !o.keepFreeFloatingNodes && !T && (g === null || v === "@graph" || (O(E, g, "@container") || []).includes("@graph")) && (R = d({ value: R, count: I, options: o })), R;
  };
  function d({
    value: E,
    count: g,
    options: F
  }) {
    if (g === 0 || "@value" in E || "@list" in E || g === 1 && "@id" in E) {
      if (F.eventHandler) {
        let o, T;
        g === 0 ? (o = "empty object", T = "Dropping empty object.") : "@value" in E ? (o = "object with only @value", T = "Dropping object with only @value.") : "@list" in E ? (o = "object with only @list", T = "Dropping object with only @list.") : g === 1 && "@id" in E && (o = "object with only @id", T = "Dropping object with only @id."), c({
          event: {
            type: ["JsonLdEvent"],
            code: o,
            level: "warning",
            message: T,
            details: {
              value: E
            }
          },
          options: F
        });
      }
      return null;
    }
    return E;
  }
  async function x({
    activeCtx: E,
    activeProperty: g,
    expandedActiveProperty: F,
    element: o,
    expandedParent: T,
    options: A = {},
    insideList: q,
    typeKey: v,
    typeScopedContext: V
  }) {
    const P = Object.keys(o).sort(), G = [];
    let X;
    const R = o[v] && N(
      E,
      s(o[v]) ? o[v][0] : o[v],
      { vocab: !0 },
      {
        ...A,
        typeExpansion: !0
      }
    ) === "@json";
    for (const I of P) {
      let S = o[I], B;
      if (I === "@context")
        continue;
      const $ = N(E, I, { vocab: !0 }, A);
      if ($ === null || !(_($) || u($))) {
        A.eventHandler && c({
          event: {
            type: ["JsonLdEvent"],
            code: "invalid property",
            level: "warning",
            message: "Dropping property that did not expand into an absolute IRI or keyword.",
            details: {
              property: I,
              expandedProperty: $
            }
          },
          options: A
        });
        continue;
      }
      if (u($)) {
        if (F === "@reverse")
          throw new y(
            "Invalid JSON-LD syntax; a keyword cannot be used as a @reverse property.",
            "jsonld.SyntaxError",
            { code: "invalid reverse property map", value: S }
          );
        if ($ in T && $ !== "@included" && $ !== "@type")
          throw new y(
            "Invalid JSON-LD syntax; colliding keywords detected.",
            "jsonld.SyntaxError",
            { code: "colliding keywords", keyword: $ }
          );
      }
      if ($ === "@id") {
        if (!L(S)) {
          if (!A.isFrame)
            throw new y(
              'Invalid JSON-LD syntax; "@id" value must a string.',
              "jsonld.SyntaxError",
              { code: "invalid @id value", value: S }
            );
          if (p(S)) {
            if (!f(S))
              throw new y(
                'Invalid JSON-LD syntax; "@id" value an empty object or array of strings, if framing',
                "jsonld.SyntaxError",
                { code: "invalid @id value", value: S }
              );
          } else if (s(S)) {
            if (!S.every((z) => L(z)))
              throw new y(
                'Invalid JSON-LD syntax; "@id" value an empty object or array of strings, if framing',
                "jsonld.SyntaxError",
                { code: "invalid @id value", value: S }
              );
          } else
            throw new y(
              'Invalid JSON-LD syntax; "@id" value an empty object or array of strings, if framing',
              "jsonld.SyntaxError",
              { code: "invalid @id value", value: S }
            );
        }
        k(
          T,
          "@id",
          h(S).map((z) => {
            if (L(z)) {
              const K = N(E, z, { base: !0 }, A);
              return A.eventHandler && (K === null ? c(z === null ? {
                event: {
                  type: ["JsonLdEvent"],
                  code: "null @id value",
                  level: "warning",
                  message: "Null @id found.",
                  details: {
                    id: z
                  }
                },
                options: A
              } : {
                event: {
                  type: ["JsonLdEvent"],
                  code: "reserved @id value",
                  level: "warning",
                  message: "Reserved @id found.",
                  details: {
                    id: z
                  }
                },
                options: A
              }) : _(K) || c({
                event: {
                  type: ["JsonLdEvent"],
                  code: "relative @id reference",
                  level: "warning",
                  message: "Relative @id reference found.",
                  details: {
                    id: z,
                    expandedId: K
                  }
                },
                options: A
              })), K;
            }
            return z;
          }),
          { propertyIsArray: A.isFrame }
        );
        continue;
      }
      if ($ === "@type") {
        p(S) && (S = Object.fromEntries(Object.entries(S).map(([z, K]) => [
          N(V, z, { vocab: !0 }),
          h(K).map(
            (C) => N(
              V,
              C,
              { base: !0, vocab: !0 },
              { ...A, typeExpansion: !0 }
            )
          )
        ]))), i(S, A.isFrame), k(
          T,
          "@type",
          h(S).map((z) => {
            if (L(z)) {
              const K = N(
                V,
                z,
                { base: !0, vocab: !0 },
                { ...A, typeExpansion: !0 }
              );
              return K !== "@json" && !_(K) && A.eventHandler && c({
                event: {
                  type: ["JsonLdEvent"],
                  code: "relative @type reference",
                  level: "warning",
                  message: "Relative @type reference found.",
                  details: {
                    type: z
                  }
                },
                options: A
              }), K;
            }
            return z;
          }),
          { propertyIsArray: !!A.isFrame }
        );
        continue;
      }
      if ($ === "@included" && w(E, 1.1)) {
        const z = h(await j.expand({
          activeCtx: E,
          activeProperty: g,
          element: S,
          options: A
        }));
        if (!z.every((K) => b(K)))
          throw new y(
            "Invalid JSON-LD syntax; values of @included must expand to node objects.",
            "jsonld.SyntaxError",
            { code: "invalid @included value", value: S }
          );
        k(
          T,
          "@included",
          z,
          { propertyIsArray: !0 }
        );
        continue;
      }
      if ($ === "@graph" && !(p(S) || s(S)))
        throw new y(
          'Invalid JSON-LD syntax; "@graph" value must not be an object or an array.',
          "jsonld.SyntaxError",
          { code: "invalid @graph value", value: S }
        );
      if ($ === "@value") {
        X = S, R && w(E, 1.1) ? T["@value"] = S : k(
          T,
          "@value",
          S,
          { propertyIsArray: A.isFrame }
        );
        continue;
      }
      if ($ === "@language") {
        if (S === null)
          continue;
        if (!L(S) && !A.isFrame)
          throw new y(
            'Invalid JSON-LD syntax; "@language" value must be a string.',
            "jsonld.SyntaxError",
            { code: "invalid language-tagged string", value: S }
          );
        S = h(S).map((z) => L(z) ? z.toLowerCase() : z);
        for (const z of S)
          L(z) && !z.match(D) && A.eventHandler && c({
            event: {
              type: ["JsonLdEvent"],
              code: "invalid @language value",
              level: "warning",
              message: "@language value must be valid BCP47.",
              details: {
                language: z
              }
            },
            options: A
          });
        k(
          T,
          "@language",
          S,
          { propertyIsArray: A.isFrame }
        );
        continue;
      }
      if ($ === "@direction") {
        if (!L(S) && !A.isFrame)
          throw new y(
            'Invalid JSON-LD syntax; "@direction" value must be a string.',
            "jsonld.SyntaxError",
            { code: "invalid base direction", value: S }
          );
        S = h(S);
        for (const z of S)
          if (L(z) && z !== "ltr" && z !== "rtl")
            throw new y(
              'Invalid JSON-LD syntax; "@direction" must be "ltr" or "rtl".',
              "jsonld.SyntaxError",
              { code: "invalid base direction", value: S }
            );
        k(
          T,
          "@direction",
          S,
          { propertyIsArray: A.isFrame }
        );
        continue;
      }
      if ($ === "@index") {
        if (!L(S))
          throw new y(
            'Invalid JSON-LD syntax; "@index" value must be a string.',
            "jsonld.SyntaxError",
            { code: "invalid @index value", value: S }
          );
        k(T, "@index", S);
        continue;
      }
      if ($ === "@reverse") {
        if (!p(S))
          throw new y(
            'Invalid JSON-LD syntax; "@reverse" value must be an object.',
            "jsonld.SyntaxError",
            { code: "invalid @reverse value", value: S }
          );
        if (B = await j.expand({
          activeCtx: E,
          activeProperty: "@reverse",
          element: S,
          options: A
        }), "@reverse" in B)
          for (const K in B["@reverse"])
            k(
              T,
              K,
              B["@reverse"][K],
              { propertyIsArray: !0 }
            );
        let z = T["@reverse"] || null;
        for (const K in B) {
          if (K === "@reverse")
            continue;
          z === null && (z = T["@reverse"] = {}), k(z, K, [], { propertyIsArray: !0 });
          const C = B[K];
          for (let Y = 0; Y < C.length; ++Y) {
            const Z = C[Y];
            if (n(Z) || t(Z))
              throw new y(
                'Invalid JSON-LD syntax; "@reverse" value must not be a @value or an @list.',
                "jsonld.SyntaxError",
                { code: "invalid reverse property value", value: B }
              );
            k(z, K, Z, { propertyIsArray: !0 });
          }
        }
        continue;
      }
      if ($ === "@nest") {
        G.push(I);
        continue;
      }
      let U = E;
      const Q = O(E, I, "@context");
      r(Q) || (U = await l({
        activeCtx: E,
        localCtx: Q,
        propagate: !0,
        overrideProtected: !0,
        options: A
      }));
      const W = O(E, I, "@container") || [];
      if (W.includes("@language") && p(S)) {
        const z = O(U, I, "@direction");
        B = J(U, S, z, A);
      } else if (W.includes("@index") && p(S)) {
        const z = W.includes("@graph"), K = O(U, I, "@index") || "@index", C = K !== "@index" && N(E, K, { vocab: !0 }, A);
        B = await M({
          activeCtx: U,
          options: A,
          activeProperty: I,
          value: S,
          asGraph: z,
          indexKey: K,
          propertyIndex: C
        });
      } else if (W.includes("@id") && p(S)) {
        const z = W.includes("@graph");
        B = await M({
          activeCtx: U,
          options: A,
          activeProperty: I,
          value: S,
          asGraph: z,
          indexKey: "@id"
        });
      } else if (W.includes("@type") && p(S))
        B = await M({
          // since container is `@type`, revert type scoped context when expanding
          activeCtx: U.revertToPreviousContext(),
          options: A,
          activeProperty: I,
          value: S,
          asGraph: !1,
          indexKey: "@type"
        });
      else {
        const z = $ === "@list";
        if (z || $ === "@set") {
          let K = g;
          z && F === "@graph" && (K = null), B = await j.expand({
            activeCtx: U,
            activeProperty: K,
            element: S,
            options: A,
            insideList: z
          });
        } else O(E, I, "@type") === "@json" ? B = {
          "@type": "@json",
          "@value": S
        } : B = await j.expand({
          activeCtx: U,
          activeProperty: I,
          element: S,
          options: A,
          insideList: !1
        });
      }
      if (!(B === null && $ !== "@value")) {
        if ($ !== "@list" && !t(B) && W.includes("@list") && (B = { "@list": h(B) }), W.includes("@graph") && !W.some((z) => z === "@id" || z === "@index")) {
          if (B = h(B), A.isFrame || (B = B.filter((z) => {
            const K = Object.keys(z).length;
            return d({ value: z, count: K, options: A }) !== null;
          })), B.length === 0)
            continue;
          B = B.map((z) => ({ "@graph": h(z) }));
        }
        if (U.mappings.has(I) && U.mappings.get(I).reverse) {
          const z = T["@reverse"] = T["@reverse"] || {};
          B = h(B);
          for (let K = 0; K < B.length; ++K) {
            const C = B[K];
            if (n(C) || t(C))
              throw new y(
                'Invalid JSON-LD syntax; "@reverse" value must not be a @value or an @list.',
                "jsonld.SyntaxError",
                { code: "invalid reverse property value", value: B }
              );
            k(z, $, C, { propertyIsArray: !0 });
          }
          continue;
        }
        k(T, $, B, {
          propertyIsArray: !0
        });
      }
    }
    if ("@value" in T && !(T["@type"] === "@json" && w(E, 1.1))) {
      if ((p(X) || s(X)) && !A.isFrame)
        throw new y(
          'Invalid JSON-LD syntax; "@value" value must not be an object or an array.',
          "jsonld.SyntaxError",
          { code: "invalid value object value", value: X }
        );
    }
    for (const I of G) {
      const S = s(o[I]) ? o[I] : [o[I]];
      for (const B of S) {
        if (!p(B) || Object.keys(B).some(($) => N(E, $, { vocab: !0 }, A) === "@value"))
          throw new y(
            "Invalid JSON-LD syntax; nested value must be a node object.",
            "jsonld.SyntaxError",
            { code: "invalid @nest value", value: B }
          );
        await x({
          activeCtx: E,
          activeProperty: g,
          expandedActiveProperty: F,
          element: B,
          expandedParent: T,
          options: A,
          insideList: q,
          typeScopedContext: V,
          typeKey: v
        });
      }
    }
  }
  function m({ activeCtx: E, activeProperty: g, value: F, options: o }) {
    if (F == null)
      return null;
    const T = N(
      E,
      g,
      { vocab: !0 },
      o
    );
    if (T === "@id")
      return N(E, F, { base: !0 }, o);
    if (T === "@type")
      return N(
        E,
        F,
        { vocab: !0, base: !0 },
        { ...o, typeExpansion: !0 }
      );
    const A = O(E, g, "@type");
    if ((A === "@id" || T === "@graph") && L(F)) {
      const v = N(E, F, { base: !0 }, o);
      return v === null && F.match(H) && o.eventHandler && c({
        event: {
          type: ["JsonLdEvent"],
          code: "reserved @id value",
          level: "warning",
          message: "Reserved @id found.",
          details: {
            id: g
          }
        },
        options: o
      }), { "@id": v };
    }
    if (A === "@vocab" && L(F))
      return {
        "@id": N(E, F, { vocab: !0, base: !0 }, o)
      };
    if (u(T))
      return F;
    const q = {};
    if (A && !["@id", "@vocab", "@none"].includes(A))
      q["@type"] = A;
    else if (L(F)) {
      const v = O(E, g, "@language");
      v !== null && (q["@language"] = v);
      const V = O(E, g, "@direction");
      V !== null && (q["@direction"] = V);
    }
    return ["boolean", "number", "string"].includes(typeof F) || (F = F.toString()), q["@value"] = F, q;
  }
  function J(E, g, F, o) {
    const T = [], A = Object.keys(g).sort();
    for (const q of A) {
      const v = N(E, q, { vocab: !0 }, o);
      let V = g[q];
      s(V) || (V = [V]);
      for (const P of V) {
        if (P === null)
          continue;
        if (!L(P))
          throw new y(
            "Invalid JSON-LD syntax; language map values must be strings.",
            "jsonld.SyntaxError",
            { code: "invalid language map value", languageMap: g }
          );
        const G = { "@value": P };
        v !== "@none" && (q.match(D) || o.eventHandler && c({
          event: {
            type: ["JsonLdEvent"],
            code: "invalid @language value",
            level: "warning",
            message: "@language value must be valid BCP47.",
            details: {
              language: q
            }
          },
          options: o
        }), G["@language"] = q.toLowerCase()), F && (G["@direction"] = F), T.push(G);
      }
    }
    return T;
  }
  async function M({
    activeCtx: E,
    options: g,
    activeProperty: F,
    value: o,
    asGraph: T,
    indexKey: A,
    propertyIndex: q
  }) {
    const v = [], V = Object.keys(o).sort(), P = A === "@type";
    for (let G of V) {
      if (P) {
        const I = O(E, G, "@context");
        r(I) || (E = await l({
          activeCtx: E,
          localCtx: I,
          propagate: !1,
          options: g
        }));
      }
      let X = o[G];
      s(X) || (X = [X]), X = await j.expand({
        activeCtx: E,
        activeProperty: F,
        element: X,
        options: g,
        insideList: !1,
        insideIndex: !0
      });
      let R;
      q ? G === "@none" ? R = "@none" : R = m(
        { activeCtx: E, activeProperty: A, value: G, options: g }
      ) : R = N(E, G, { vocab: !0 }, g), A === "@id" ? G = N(E, G, { base: !0 }, g) : P && (G = R);
      for (let I of X) {
        if (T && !a(I) && (I = { "@graph": [I] }), A === "@type")
          R === "@none" || (I["@type"] ? I["@type"] = [G].concat(I["@type"]) : I["@type"] = [G]);
        else {
          if (n(I) && !["@language", "@type", "@index"].includes(A))
            throw new y(
              `Invalid JSON-LD syntax; Attempt to add illegal key to value object: "${A}".`,
              "jsonld.SyntaxError",
              { code: "invalid value object", value: I }
            );
          q ? R !== "@none" && k(I, q, R, {
            propertyIsArray: !0,
            prependValue: !0
          }) : R !== "@none" && !(A in I) && (I[A] = G);
        }
        v.push(I);
      }
    }
    return v;
  }
  return Be;
}
var Ve, Tt;
function de() {
  if (Tt) return Ve;
  Tt = 1;
  const { isKeyword: y } = se(), s = re(), p = ee(), f = te(), L = ne(), r = {};
  return Ve = r, r.createMergedNodeMap = (t, n) => {
    n = n || {};
    const a = n.issuer || new f.IdentifierIssuer("_:b"), b = { "@default": {} };
    return r.createNodeMap(t, b, "@default", a), r.mergeNodeMaps(b);
  }, r.createNodeMap = (t, n, a, b, N, O) => {
    if (p.isArray(t)) {
      for (const _ of t)
        r.createNodeMap(_, n, a, b, void 0, O);
      return;
    }
    if (!p.isObject(t)) {
      O && O.push(t);
      return;
    }
    if (s.isValue(t)) {
      if ("@type" in t) {
        let _ = t["@type"];
        _.indexOf("_:") === 0 && (t["@type"] = _ = b.getId(_));
      }
      O && O.push(t);
      return;
    } else if (O && s.isList(t)) {
      const _ = [];
      r.createNodeMap(t["@list"], n, a, b, N, _), O.push({ "@list": _ });
      return;
    }
    if ("@type" in t) {
      const _ = t["@type"];
      for (const D of _)
        D.indexOf("_:") === 0 && b.getId(D);
    }
    p.isUndefined(N) && (N = s.isBlankNode(t) ? b.getId(t["@id"]) : t["@id"]), O && O.push({ "@id": N });
    const u = n[a], l = u[N] = u[N] || {};
    l["@id"] = N;
    const w = Object.keys(t).sort();
    for (let _ of w) {
      if (_ === "@id")
        continue;
      if (_ === "@reverse") {
        const H = { "@id": N }, k = t["@reverse"];
        for (const h in k) {
          const e = k[h];
          for (const i of e) {
            let c = i["@id"];
            s.isBlankNode(i) && (c = b.getId(c)), r.createNodeMap(i, n, a, b, c), f.addValue(
              u[c],
              h,
              H,
              { propertyIsArray: !0, allowDuplicate: !1 }
            );
          }
        }
        continue;
      }
      if (_ === "@graph") {
        N in n || (n[N] = {}), r.createNodeMap(t[_], n, N, b);
        continue;
      }
      if (_ === "@included") {
        r.createNodeMap(t[_], n, a, b);
        continue;
      }
      if (_ !== "@type" && y(_)) {
        if (_ === "@index" && _ in l && (t[_] !== l[_] || t[_]["@id"] !== l[_]["@id"]))
          throw new L(
            "Invalid JSON-LD syntax; conflicting @index property detected.",
            "jsonld.SyntaxError",
            { code: "conflicting indexes", subject: l }
          );
        l[_] = t[_];
        continue;
      }
      const D = t[_];
      if (_.indexOf("_:") === 0 && (_ = b.getId(_)), D.length === 0) {
        f.addValue(l, _, [], { propertyIsArray: !0 });
        continue;
      }
      for (let H of D)
        if (_ === "@type" && (H = H.indexOf("_:") === 0 ? b.getId(H) : H), s.isSubject(H) || s.isSubjectReference(H)) {
          if ("@id" in H && !H["@id"])
            continue;
          const k = s.isBlankNode(H) ? b.getId(H["@id"]) : H["@id"];
          f.addValue(
            l,
            _,
            { "@id": k },
            { propertyIsArray: !0, allowDuplicate: !1 }
          ), r.createNodeMap(H, n, a, b, k);
        } else if (s.isValue(H))
          f.addValue(
            l,
            _,
            H,
            { propertyIsArray: !0, allowDuplicate: !1 }
          );
        else if (s.isList(H)) {
          const k = [];
          r.createNodeMap(H["@list"], n, a, b, N, k), H = { "@list": k }, f.addValue(
            l,
            _,
            H,
            { propertyIsArray: !0, allowDuplicate: !1 }
          );
        } else
          r.createNodeMap(H, n, a, b, N), f.addValue(
            l,
            _,
            H,
            { propertyIsArray: !0, allowDuplicate: !1 }
          );
    }
  }, r.mergeNodeMapGraphs = (t) => {
    const n = {};
    for (const a of Object.keys(t).sort())
      for (const b of Object.keys(t[a]).sort()) {
        const N = t[a][b];
        b in n || (n[b] = { "@id": b });
        const O = n[b];
        for (const u of Object.keys(N).sort())
          if (y(u) && u !== "@type")
            O[u] = f.clone(N[u]);
          else
            for (const l of N[u])
              f.addValue(
                O,
                u,
                f.clone(l),
                { propertyIsArray: !0, allowDuplicate: !1 }
              );
      }
    return n;
  }, r.mergeNodeMaps = (t) => {
    const n = t["@default"], a = Object.keys(t).sort();
    for (const b of a) {
      if (b === "@default")
        continue;
      const N = t[b];
      let O = n[b];
      O ? "@graph" in O || (O["@graph"] = []) : n[b] = O = {
        "@id": b,
        "@graph": []
      };
      const u = O["@graph"];
      for (const l of Object.keys(N).sort()) {
        const w = N[l];
        s.isSubjectReference(w) || u.push(w);
      }
    }
    return n;
  }, Ve;
}
var Ge, kt;
function pn() {
  if (kt) return Ge;
  kt = 1;
  const {
    isSubjectReference: y
  } = re(), {
    createMergedNodeMap: s
  } = de(), p = {};
  return Ge = p, p.flatten = (f) => {
    const L = s(f), r = [], t = Object.keys(L).sort();
    for (let n = 0; n < t.length; ++n) {
      const a = L[t[n]];
      y(a) || r.push(a);
    }
    return r;
  }, Ge;
}
var ze, Mt;
function gn() {
  if (Mt) return ze;
  Mt = 1;
  const y = ne(), s = re(), p = ee(), {
    REGEX_BCP47: f,
    addValue: L
  } = te(), {
    handleEvent: r
  } = ae(), {
    // RDF,
    RDF_LIST: t,
    RDF_FIRST: n,
    RDF_REST: a,
    RDF_NIL: b,
    RDF_TYPE: N,
    // RDF_PLAIN_LITERAL,
    // RDF_XML_LITERAL,
    RDF_JSON_LITERAL: O,
    // RDF_OBJECT,
    // RDF_LANGSTRING,
    // XSD,
    XSD_BOOLEAN: u,
    XSD_DOUBLE: l,
    XSD_INTEGER: w,
    XSD_STRING: _
  } = tt(), D = {};
  ze = D, D.fromRDF = async (k, h) => {
    const {
      useRdfType: e = !1,
      useNativeTypes: i = !1,
      rdfDirection: c = null
    } = h, j = {}, d = { "@default": j }, x = {};
    if (c) {
      if (c === "compound-literal")
        throw new y(
          "Unsupported rdfDirection value.",
          "jsonld.InvalidRdfDirection",
          { value: c }
        );
      if (c !== "i18n-datatype")
        throw new y(
          "Unknown rdfDirection value.",
          "jsonld.InvalidRdfDirection",
          { value: c }
        );
    }
    for (const M of k) {
      const E = M.graph.termType === "DefaultGraph" ? "@default" : M.graph.value;
      E in d || (d[E] = {}), E !== "@default" && !(E in j) && (j[E] = { "@id": E });
      const g = d[E], F = M.subject.value, o = M.predicate.value, T = M.object;
      F in g || (g[F] = { "@id": F });
      const A = g[F], q = T.termType.endsWith("Node");
      if (q && !(T.value in g) && (g[T.value] = { "@id": T.value }), o === N && !e && q) {
        L(A, "@type", T.value, { propertyIsArray: !0 });
        continue;
      }
      const v = H(T, i, c, h);
      if (L(A, o, v, { propertyIsArray: !0 }), q)
        if (T.value === b) {
          const V = g[T.value];
          "usages" in V || (V.usages = []), V.usages.push({
            node: A,
            property: o,
            value: v
          });
        } else T.value in x ? x[T.value] = !1 : x[T.value] = {
          node: A,
          property: o,
          value: v
        };
    }
    for (const M in d) {
      const E = d[M];
      if (!(b in E))
        continue;
      const g = E[b];
      if (g.usages) {
        for (let F of g.usages) {
          let o = F.node, T = F.property, A = F.value;
          const q = [], v = [];
          let V = Object.keys(o).length;
          for (; T === a && p.isObject(x[o["@id"]]) && p.isArray(o[n]) && o[n].length === 1 && p.isArray(o[a]) && o[a].length === 1 && (V === 3 || V === 4 && p.isArray(o["@type"]) && o["@type"].length === 1 && o["@type"][0] === t) && (q.push(o[n][0]), v.push(o["@id"]), F = x[o["@id"]], o = F.node, T = F.property, A = F.value, V = Object.keys(o).length, !!s.isBlankNode(o)); )
            ;
          delete A["@id"], A["@list"] = q.reverse();
          for (const P of v)
            delete E[P];
        }
        delete g.usages;
      }
    }
    const m = [], J = Object.keys(j).sort();
    for (const M of J) {
      const E = j[M];
      if (M in d) {
        const g = E["@graph"] = [], F = d[M], o = Object.keys(F).sort();
        for (const T of o) {
          const A = F[T];
          s.isSubjectReference(A) || g.push(A);
        }
      }
      s.isSubjectReference(E) || m.push(E);
    }
    return m;
  };
  function H(k, h, e, i) {
    if (k.termType.endsWith("Node"))
      return { "@id": k.value };
    const c = { "@value": k.value };
    if (k.language)
      k.language.match(f) || i.eventHandler && r({
        event: {
          type: ["JsonLdEvent"],
          code: "invalid @language value",
          level: "warning",
          message: "@language value must be valid BCP47.",
          details: {
            language: k.language
          }
        },
        options: i
      }), c["@language"] = k.language;
    else {
      let j = k.datatype.value;
      if (j || (j = _), j === O) {
        j = "@json";
        try {
          c["@value"] = JSON.parse(c["@value"]);
        } catch (d) {
          throw new y(
            "JSON literal could not be parsed.",
            "jsonld.InvalidJsonLiteral",
            { code: "invalid JSON literal", value: c["@value"], cause: d }
          );
        }
      }
      if (h) {
        if (j === u)
          c["@value"] === "true" ? c["@value"] = !0 : c["@value"] === "false" && (c["@value"] = !1);
        else if (p.isNumeric(c["@value"]))
          if (j === w) {
            const d = parseInt(c["@value"], 10);
            d.toFixed(0) === c["@value"] && (c["@value"] = d);
          } else j === l && (c["@value"] = parseFloat(c["@value"]));
        [u, w, l, _].includes(j) || (c["@type"] = j);
      } else if (e === "i18n-datatype" && j.startsWith("https://www.w3.org/ns/i18n#")) {
        const [, d, x] = j.split(/[#_]/);
        d.length > 0 && (c["@language"] = d, d.match(f) || i.eventHandler && r({
          event: {
            type: ["JsonLdEvent"],
            code: "invalid @language value",
            level: "warning",
            message: "@language value must be valid BCP47.",
            details: {
              language: d
            }
          },
          options: i
        })), c["@direction"] = x;
      } else j !== _ && (c["@type"] = j);
    }
    return c;
  }
  return ze;
}
var $e, qt;
function yn() {
  return qt || (qt = 1, $e = function y(s) {
    return s === null || typeof s != "object" || s.toJSON != null ? JSON.stringify(s) : Array.isArray(s) ? "[" + s.reduce((p, f, L) => {
      const r = L === 0 ? "" : ",", t = f === void 0 || typeof f == "symbol" ? null : f;
      return p + r + y(t);
    }, "") + "]" : "{" + Object.keys(s).sort().reduce((p, f, L) => {
      if (s[f] === void 0 || typeof s[f] == "symbol")
        return p;
      const r = p.length === 0 ? "" : ",";
      return p + r + y(f) + ":" + y(s[f]);
    }, "") + "}";
  }), $e;
}
var Xe, Jt;
function vn() {
  if (Jt) return Xe;
  Jt = 1;
  const { createNodeMap: y } = de(), { isKeyword: s } = se(), p = re(), f = yn(), L = ne(), r = ee(), t = te(), {
    handleEvent: n
  } = ae(), {
    // RDF,
    // RDF_LIST,
    RDF_FIRST: a,
    RDF_REST: b,
    RDF_NIL: N,
    RDF_TYPE: O,
    // RDF_PLAIN_LITERAL,
    // RDF_XML_LITERAL,
    RDF_JSON_LITERAL: u,
    // RDF_OBJECT,
    RDF_LANGSTRING: l,
    // XSD,
    XSD_BOOLEAN: w,
    XSD_DOUBLE: _,
    XSD_INTEGER: D,
    XSD_STRING: H
  } = tt(), {
    isAbsolute: k
  } = ie(), h = {};
  Xe = h, h.toRDF = (j, d) => {
    const x = new t.IdentifierIssuer("_:b"), m = { "@default": {} };
    y(j, m, "@default", x);
    const J = [], M = Object.keys(m).sort();
    for (const E of M) {
      let g;
      if (E === "@default")
        g = { termType: "DefaultGraph", value: "" };
      else if (k(E))
        E.startsWith("_:") ? g = { termType: "BlankNode" } : g = { termType: "NamedNode" }, g.value = E;
      else {
        d.eventHandler && n({
          event: {
            type: ["JsonLdEvent"],
            code: "relative graph reference",
            level: "warning",
            message: "Relative graph reference found.",
            details: {
              graph: E
            }
          },
          options: d
        });
        continue;
      }
      e(J, m[E], g, x, d);
    }
    return J;
  };
  function e(j, d, x, m, J) {
    const M = Object.keys(d).sort();
    for (const E of M) {
      const g = d[E], F = Object.keys(g).sort();
      for (let o of F) {
        const T = g[o];
        if (o === "@type")
          o = O;
        else if (s(o))
          continue;
        for (const A of T) {
          const q = {
            termType: E.startsWith("_:") ? "BlankNode" : "NamedNode",
            value: E
          };
          if (!k(E)) {
            J.eventHandler && n({
              event: {
                type: ["JsonLdEvent"],
                code: "relative subject reference",
                level: "warning",
                message: "Relative subject reference found.",
                details: {
                  subject: E
                }
              },
              options: J
            });
            continue;
          }
          const v = {
            termType: o.startsWith("_:") ? "BlankNode" : "NamedNode",
            value: o
          };
          if (!k(o)) {
            J.eventHandler && n({
              event: {
                type: ["JsonLdEvent"],
                code: "relative predicate reference",
                level: "warning",
                message: "Relative predicate reference found.",
                details: {
                  predicate: o
                }
              },
              options: J
            });
            continue;
          }
          if (v.termType === "BlankNode" && !J.produceGeneralizedRdf) {
            J.eventHandler && n({
              event: {
                type: ["JsonLdEvent"],
                code: "blank node predicate",
                level: "warning",
                message: "Dropping blank node predicate.",
                details: {
                  // FIXME: add better issuer API to get reverse mapping
                  property: m.getOldIds().find((P) => m.getId(P) === o)
                }
              },
              options: J
            });
            continue;
          }
          const V = c(
            A,
            m,
            j,
            x,
            J.rdfDirection,
            J
          );
          V && j.push({
            subject: q,
            predicate: v,
            object: V,
            graph: x
          });
        }
      }
    }
  }
  function i(j, d, x, m, J, M) {
    const E = { termType: "NamedNode", value: a }, g = { termType: "NamedNode", value: b }, F = { termType: "NamedNode", value: N }, o = j.pop(), T = o ? { termType: "BlankNode", value: d.getId() } : F;
    let A = T;
    for (const q of j) {
      const v = c(
        q,
        d,
        x,
        m,
        J,
        M
      ), V = { termType: "BlankNode", value: d.getId() };
      x.push({
        subject: A,
        predicate: E,
        object: v,
        graph: m
      }), x.push({
        subject: A,
        predicate: g,
        object: V,
        graph: m
      }), A = V;
    }
    if (o) {
      const q = c(
        o,
        d,
        x,
        m,
        J,
        M
      );
      x.push({
        subject: A,
        predicate: E,
        object: q,
        graph: m
      }), x.push({
        subject: A,
        predicate: g,
        object: F,
        graph: m
      });
    }
    return T;
  }
  function c(j, d, x, m, J, M) {
    const E = {};
    if (p.isValue(j)) {
      E.termType = "Literal", E.value = void 0, E.datatype = {
        termType: "NamedNode"
      };
      let g = j["@value"];
      const F = j["@type"] || null;
      if (F === "@json")
        E.value = f(g), E.datatype.value = u;
      else if (r.isBoolean(g))
        E.value = g.toString(), E.datatype.value = F || w;
      else if (r.isDouble(g) || F === _)
        r.isDouble(g) || (g = parseFloat(g)), E.value = g.toExponential(15).replace(/(\d)0*e\+?/, "$1E"), E.datatype.value = F || _;
      else if (r.isNumber(g))
        E.value = g.toFixed(0), E.datatype.value = F || D;
      else if ("@direction" in j && J === "i18n-datatype") {
        const o = (j["@language"] || "").toLowerCase(), T = j["@direction"], A = `https://www.w3.org/ns/i18n#${o}_${T}`;
        E.datatype.value = A, E.value = g;
      } else {
        if ("@direction" in j && J === "compound-literal")
          throw new L(
            "Unsupported rdfDirection value.",
            "jsonld.InvalidRdfDirection",
            { value: J }
          );
        if ("@direction" in j && J)
          throw new L(
            "Unknown rdfDirection value.",
            "jsonld.InvalidRdfDirection",
            { value: J }
          );
        "@language" in j ? ("@direction" in j && !J && M.eventHandler && n({
          event: {
            type: ["JsonLdEvent"],
            code: "rdfDirection not set",
            level: "warning",
            message: "rdfDirection not set for @direction.",
            details: {
              object: E.value
            }
          },
          options: M
        }), E.value = g, E.datatype.value = F || l, E.language = j["@language"]) : ("@direction" in j && !J && M.eventHandler && n({
          event: {
            type: ["JsonLdEvent"],
            code: "rdfDirection not set",
            level: "warning",
            message: "rdfDirection not set for @direction.",
            details: {
              object: E.value
            }
          },
          options: M
        }), E.value = g, E.datatype.value = F || H);
      }
    } else if (p.isList(j)) {
      const g = i(
        j["@list"],
        d,
        x,
        m,
        J,
        M
      );
      E.termType = g.termType, E.value = g.value;
    } else {
      const g = r.isObject(j) ? j["@id"] : j;
      E.termType = g.startsWith("_:") ? "BlankNode" : "NamedNode", E.value = g;
    }
    return E.termType === "NamedNode" && !k(E.value) ? (M.eventHandler && n({
      event: {
        type: ["JsonLdEvent"],
        code: "relative object reference",
        level: "warning",
        message: "Relative object reference found.",
        details: {
          object: E.value
        }
      },
      options: M
    }), null) : E;
  }
  return Xe;
}
var Qe, Ft;
function mn() {
  if (Ft) return Qe;
  Ft = 1;
  const { isKeyword: y } = se(), s = re(), p = ee(), f = te(), L = ie(), r = ne(), {
    createNodeMap: t,
    mergeNodeMapGraphs: n
  } = de(), a = {};
  Qe = a, a.frameMergedOrDefault = (e, i, c) => {
    const j = {
      options: c,
      embedded: !1,
      graph: "@default",
      graphMap: { "@default": {} },
      subjectStack: [],
      link: {},
      bnodeMap: {}
    }, d = new f.IdentifierIssuer("_:b");
    t(e, j.graphMap, "@default", d), c.merged && (j.graphMap["@merged"] = n(j.graphMap), j.graph = "@merged"), j.subjects = j.graphMap[j.graph];
    const x = [];
    a.frame(j, Object.keys(j.subjects).sort(), i, x), c.pruneBlankNodeIdentifiers && (c.bnodesToClear = Object.keys(j.bnodeMap).filter((m) => j.bnodeMap[m].length === 1));
    // remove @preserve from results
    return c.link = {}, D(x, c);
  }, a.frame = (e, i, c, j, d = null) => {
    u(c), c = c[0];
    const x = e.options, m = {
      embed: O(c, x, "embed"),
      explicit: O(c, x, "explicit"),
      requireAll: O(c, x, "requireAll")
    };
    e.link.hasOwnProperty(e.graph) || (e.link[e.graph] = {});
    const J = e.link[e.graph], M = l(e, i, c, m), E = Object.keys(M).sort();
    for (const g of E) {
      const F = M[g];
      if (d === null ? e.uniqueEmbeds = { [e.graph]: {} } : e.uniqueEmbeds[e.graph] = e.uniqueEmbeds[e.graph] || {}, m.embed === "@link" && g in J) {
        H(j, d, J[g]);
        continue;
      }
      const o = { "@id": g };
      if (g.indexOf("_:") === 0 && f.addValue(e.bnodeMap, g, o, { propertyIsArray: !0 }), J[g] = o, (m.embed === "@first" || m.embed === "@last") && e.is11)
        throw new r(
          "Invalid JSON-LD syntax; invalid value of @embed.",
          "jsonld.SyntaxError",
          { code: "invalid @embed value", frame: c }
        );
      if (!(!e.embedded && e.uniqueEmbeds[e.graph].hasOwnProperty(g))) {
        if (e.embedded && (m.embed === "@never" || N(F, e.graph, e.subjectStack))) {
          H(j, d, o);
          continue;
        }
        if (e.embedded && (m.embed == "@first" || m.embed == "@once") && e.uniqueEmbeds[e.graph].hasOwnProperty(g)) {
          H(j, d, o);
          continue;
        }
        if (m.embed === "@last" && g in e.uniqueEmbeds[e.graph] && _(e, g), e.uniqueEmbeds[e.graph][g] = { parent: j, property: d }, e.subjectStack.push({ subject: F, graph: e.graph }), g in e.graphMap) {
          let T = !1, A = null;
          "@graph" in c ? (A = c["@graph"][0], T = !(g === "@merged" || g === "@default"), p.isObject(A) || (A = {})) : (T = e.graph !== "@merged", A = {}), T && a.frame(
            { ...e, graph: g, embedded: !1 },
            Object.keys(e.graphMap[g]).sort(),
            [A],
            o,
            "@graph"
          );
        }
        "@included" in c && a.frame(
          { ...e, embedded: !1 },
          i,
          c["@included"],
          o,
          "@included"
        );
        for (const T of Object.keys(F).sort()) {
          if (y(T)) {
            if (o[T] = f.clone(F[T]), T === "@type")
              for (const A of F["@type"])
                A.indexOf("_:") === 0 && f.addValue(
                  e.bnodeMap,
                  A,
                  o,
                  { propertyIsArray: !0 }
                );
            continue;
          }
          if (!(m.explicit && !(T in c)))
            for (const A of F[T]) {
              const q = T in c ? c[T] : b(m);
              if (s.isList(A)) {
                const v = c[T] && c[T][0] && c[T][0]["@list"] ? c[T][0]["@list"] : b(m), V = { "@list": [] };
                H(o, T, V);
                const P = A["@list"];
                for (const G of P)
                  s.isSubjectReference(G) ? a.frame(
                    { ...e, embedded: !0 },
                    [G["@id"]],
                    v,
                    V,
                    "@list"
                  ) : H(V, "@list", f.clone(G));
              } else s.isSubjectReference(A) ? a.frame(
                { ...e, embedded: !0 },
                [A["@id"]],
                q,
                o,
                T
              ) : h(q[0], A) && H(o, T, f.clone(A));
            }
        }
        for (const T of Object.keys(c).sort()) {
          if (T === "@type") {
            if (!p.isObject(c[T][0]) || !("@default" in c[T][0]))
              continue;
          } else if (y(T))
            continue;
          const A = c[T][0] || {};
          if (!O(A, x, "omitDefault") && !(T in o)) {
            let v = "@null";
            "@default" in A && (v = f.clone(A["@default"])), p.isArray(v) || (v = [v]), o[T] = [{ "@preserve": v }];
          }
        }
        for (const T of Object.keys(c["@reverse"] || {}).sort()) {
          const A = c["@reverse"][T];
          for (const q of Object.keys(e.subjects))
            f.getValues(e.subjects[q], T).some((V) => V["@id"] === g) && (o["@reverse"] = o["@reverse"] || {}, f.addValue(
              o["@reverse"],
              T,
              [],
              { propertyIsArray: !0 }
            ), a.frame(
              { ...e, embedded: !0 },
              [q],
              A,
              o["@reverse"][T],
              d
            ));
        }
        H(j, d, o), e.subjectStack.pop();
      }
    }
  }, a.cleanupNull = (e, i) => {
    if (p.isArray(e))
      return e.map((j) => a.cleanupNull(j, i)).filter((j) => j);
    if (e === "@null")
      return null;
    if (p.isObject(e)) {
      if ("@id" in e) {
        const c = e["@id"];
        if (i.link.hasOwnProperty(c)) {
          const j = i.link[c].indexOf(e);
          if (j !== -1)
            return i.link[c][j];
          i.link[c].push(e);
        } else
          i.link[c] = [e];
      }
      for (const c in e)
        e[c] = a.cleanupNull(e[c], i);
    }
    return e;
  };
  function b(e) {
    const i = {};
    for (const c in e)
      e[c] !== void 0 && (i["@" + c] = [e[c]]);
    return [i];
  }
  function N(e, i, c) {
    for (let j = c.length - 1; j >= 0; --j) {
      const d = c[j];
      if (d.graph === i && d.subject["@id"] === e["@id"])
        return !0;
    }
    return !1;
  }
  function O(e, i, c) {
    const j = "@" + c;
    let d = j in e ? e[j][0] : i[c];
    if (c === "embed") {
      if (d === !0)
        d = "@once";
      else if (d === !1)
        d = "@never";
      else if (d !== "@always" && d !== "@never" && d !== "@link" && d !== "@first" && d !== "@last" && d !== "@once")
        throw new r(
          "Invalid JSON-LD syntax; invalid value of @embed.",
          "jsonld.SyntaxError",
          { code: "invalid @embed value", frame: e }
        );
    }
    return d;
  }
  function u(e) {
    if (!p.isArray(e) || e.length !== 1 || !p.isObject(e[0]))
      throw new r(
        "Invalid JSON-LD syntax; a JSON-LD frame must be a single object.",
        "jsonld.SyntaxError",
        { frame: e }
      );
    if ("@id" in e[0]) {
      for (const i of f.asArray(e[0]["@id"]))
        if (!(p.isObject(i) || L.isAbsolute(i)) || p.isString(i) && i.indexOf("_:") === 0)
          throw new r(
            "Invalid JSON-LD syntax; invalid @id in frame.",
            "jsonld.SyntaxError",
            { code: "invalid frame", frame: e }
          );
    }
    if ("@type" in e[0]) {
      for (const i of f.asArray(e[0]["@type"]))
        if (!(p.isObject(i) || L.isAbsolute(i) || i === "@json") || p.isString(i) && i.indexOf("_:") === 0)
          throw new r(
            "Invalid JSON-LD syntax; invalid @type in frame.",
            "jsonld.SyntaxError",
            { code: "invalid frame", frame: e }
          );
    }
  }
  function l(e, i, c, j) {
    const d = {};
    for (const x of i) {
      const m = e.graphMap[e.graph][x];
      w(e, m, c, j) && (d[x] = m);
    }
    return d;
  }
  function w(e, i, c, j) {
    let d = !0, x = !1;
    for (const m in c) {
      let J = !1;
      const M = f.getValues(i, m), E = f.getValues(c, m).length === 0;
      if (m === "@id") {
        if (p.isEmptyObject(c["@id"][0] || {}) ? J = !0 : c["@id"].length >= 0 && (J = c["@id"].includes(M[0])), !j.requireAll)
          return J;
      } else if (m === "@type") {
        if (d = !1, E) {
          if (M.length > 0)
            return !1;
          J = !0;
        } else if (c["@type"].length === 1 && p.isEmptyObject(c["@type"][0]))
          J = M.length > 0;
        else
          for (const g of c["@type"])
            p.isObject(g) && "@default" in g ? J = !0 : J = J || M.some((F) => F === g);
        if (!j.requireAll)
          return J;
      } else {
        if (y(m))
          continue;
        {
          const g = f.getValues(c, m)[0];
          let F = !1;
          if (g && (u([g]), F = "@default" in g), d = !1, M.length === 0 && F)
            continue;
          if (M.length > 0 && E)
            return !1;
          if (g === void 0) {
            if (M.length > 0)
              return !1;
            J = !0;
          } else if (s.isList(g)) {
            const o = g["@list"][0];
            if (s.isList(M[0])) {
              const T = M[0]["@list"];
              s.isValue(o) ? J = T.some((A) => h(o, A)) : (s.isSubject(o) || s.isSubjectReference(o)) && (J = T.some((A) => k(
                e,
                o,
                A,
                j
              )));
            }
          } else s.isValue(g) ? J = M.some((o) => h(g, o)) : s.isSubjectReference(g) ? J = M.some((o) => k(e, g, o, j)) : p.isObject(g) ? J = M.length > 0 : J = !1;
        }
      }
      if (!J && j.requireAll)
        return !1;
      x = x || J;
    }
    return d || x;
  }
  function _(e, i) {
    const c = e.uniqueEmbeds[e.graph], j = c[i], d = j.parent, x = j.property, m = { "@id": i };
    if (p.isArray(d)) {
      for (let M = 0; M < d.length; ++M)
        if (f.compareValues(d[M], m)) {
          d[M] = m;
          break;
        }
    } else {
      const M = p.isArray(d[x]);
      f.removeValue(d, x, m, { propertyIsArray: M }), f.addValue(d, x, m, { propertyIsArray: M });
    }
    const J = (M) => {
      const E = Object.keys(c);
      for (const g of E)
        g in c && p.isObject(c[g].parent) && c[g].parent["@id"] === M && (delete c[g], J(g));
    };
    J(i);
  }
  /**
   * Removes the @preserve keywords from expanded result of framing.
   *
   * @param input the framed, framed output.
   * @param options the framing options used.
   *
   * @return the resulting output.
   */
  function D(e, i) {
    if (p.isArray(e))
      return e.map((c) => D(c, i));
    if (p.isObject(e)) {
      // remove @preserve
      if ("@preserve" in e)
        return e["@preserve"][0];
      if (s.isValue(e))
        return e;
      if (s.isList(e))
        return e["@list"] = D(e["@list"], i), e;
      if ("@id" in e) {
        const c = e["@id"];
        if (i.link.hasOwnProperty(c)) {
          const j = i.link[c].indexOf(e);
          if (j !== -1)
            return i.link[c][j];
          i.link[c].push(e);
        } else
          i.link[c] = [e];
      }
      for (const c in e) {
        if (c === "@id" && i.bnodesToClear.includes(e[c])) {
          delete e["@id"];
          continue;
        }
        e[c] = D(e[c], i);
      }
    }
    return e;
  }
  function H(e, i, c) {
    p.isObject(e) ? f.addValue(e, i, c, { propertyIsArray: !0 }) : e.push(c);
  }
  function k(e, i, c, j) {
    if (!("@id" in c))
      return !1;
    const d = e.subjects[c["@id"]];
    return d && w(e, d, i, j);
  }
  function h(e, i) {
    const c = i["@value"], j = i["@type"], d = i["@language"], x = e["@value"] ? p.isArray(e["@value"]) ? e["@value"] : [e["@value"]] : [], m = e["@type"] ? p.isArray(e["@type"]) ? e["@type"] : [e["@type"]] : [], J = e["@language"] ? p.isArray(e["@language"]) ? e["@language"] : [e["@language"]] : [];
    return x.length === 0 && m.length === 0 && J.length === 0 ? !0 : !(!(x.includes(c) || p.isEmptyObject(x[0])) || !(!j && m.length === 0 || m.includes(j) || j && p.isEmptyObject(m[0])) || !(!d && J.length === 0 || J.includes(d) || d && p.isEmptyObject(J[0])));
  }
  return Qe;
}
var Ke, Ht;
function bn() {
  if (Ht) return Ke;
  Ht = 1;
  const y = ne(), {
    isArray: s,
    isObject: p,
    isString: f,
    isUndefined: L
  } = ee(), {
    isList: r,
    isValue: t,
    isGraph: n,
    isSimpleGraph: a,
    isSubjectReference: b
  } = re(), {
    expandIri: N,
    getContextValue: O,
    isKeyword: u,
    process: l,
    processingMode: w
  } = se(), {
    removeBase: _,
    prependBase: D
  } = ie(), {
    REGEX_KEYWORD: H,
    addValue: k,
    asArray: h,
    compareShortestLeast: e
  } = te(), i = {};
  Ke = i, i.compact = async ({
    activeCtx: d,
    activeProperty: x = null,
    element: m,
    options: J = {}
  }) => {
    if (s(m)) {
      let E = [];
      for (let g = 0; g < m.length; ++g) {
        const F = await i.compact({
          activeCtx: d,
          activeProperty: x,
          element: m[g],
          options: J
        });
        F !== null && E.push(F);
      }
      return J.compactArrays && E.length === 1 && (O(
        d,
        x,
        "@container"
      ) || []).length === 0 && (E = E[0]), E;
    }
    const M = O(d, x, "@context");
    if (L(M) || (d = await l({
      activeCtx: d,
      localCtx: M,
      propagate: !0,
      overrideProtected: !0,
      options: J
    })), p(m)) {
      if (J.link && "@id" in m && J.link.hasOwnProperty(m["@id"])) {
        const v = J.link[m["@id"]];
        for (let V = 0; V < v.length; ++V)
          if (v[V].expanded === m)
            return v[V].compacted;
      }
      if (t(m) || b(m)) {
        const v = i.compactValue({ activeCtx: d, activeProperty: x, value: m, options: J });
        return J.link && b(m) && (J.link.hasOwnProperty(m["@id"]) || (J.link[m["@id"]] = []), J.link[m["@id"]].push({ expanded: m, compacted: v })), v;
      }
      if (r(m) && (O(
        d,
        x,
        "@container"
      ) || []).includes("@list"))
        return i.compact({
          activeCtx: d,
          activeProperty: x,
          element: m["@list"],
          options: J
        });
      const E = x === "@reverse", g = {}, F = d;
      !t(m) && !b(m) && (d = d.revertToPreviousContext());
      const o = O(F, x, "@context");
      L(o) || (d = await l({
        activeCtx: d,
        localCtx: o,
        propagate: !0,
        overrideProtected: !0,
        options: J
      })), J.link && "@id" in m && (J.link.hasOwnProperty(m["@id"]) || (J.link[m["@id"]] = []), J.link[m["@id"]].push({ expanded: m, compacted: g }));
      let T = m["@type"] || [];
      T.length > 1 && (T = Array.from(T).sort());
      const A = d;
      for (const v of T) {
        const V = i.compactIri(
          { activeCtx: A, iri: v, relativeTo: { vocab: !0 } }
        ), P = O(F, V, "@context");
        L(P) || (d = await l({
          activeCtx: d,
          localCtx: P,
          options: J,
          propagate: !1
        }));
      }
      const q = Object.keys(m).sort();
      for (const v of q) {
        const V = m[v];
        if (v === "@id") {
          let P = h(V).map(
            (X) => i.compactIri({
              activeCtx: d,
              iri: X,
              relativeTo: { vocab: !1 },
              base: J.base
            })
          );
          P.length === 1 && (P = P[0]);
          const G = i.compactIri(
            { activeCtx: d, iri: "@id", relativeTo: { vocab: !0 } }
          );
          g[G] = P;
          continue;
        }
        if (v === "@type") {
          let P = h(V).map(
            (S) => i.compactIri({
              activeCtx: F,
              iri: S,
              relativeTo: { vocab: !0 }
            })
          );
          P.length === 1 && (P = P[0]);
          const G = i.compactIri(
            { activeCtx: d, iri: "@type", relativeTo: { vocab: !0 } }
          ), I = (O(
            d,
            G,
            "@container"
          ) || []).includes("@set") && w(d, 1.1) || s(P) && V.length === 0;
          k(g, G, P, { propertyIsArray: I });
          continue;
        }
        if (v === "@reverse") {
          const P = await i.compact({
            activeCtx: d,
            activeProperty: "@reverse",
            element: V,
            options: J
          });
          for (const G in P)
            if (d.mappings.has(G) && d.mappings.get(G).reverse) {
              const X = P[G], I = (O(
                d,
                G,
                "@container"
              ) || []).includes("@set") || !J.compactArrays;
              k(
                g,
                G,
                X,
                { propertyIsArray: I }
              ), delete P[G];
            }
          if (Object.keys(P).length > 0) {
            const G = i.compactIri({
              activeCtx: d,
              iri: v,
              relativeTo: { vocab: !0 }
            });
            k(g, G, P);
          }
          continue;
        }
        if (v === "@preserve") {
          const P = await i.compact({
            activeCtx: d,
            activeProperty: x,
            element: V,
            options: J
          });
          s(P) && P.length === 0 || k(g, v, P);
          continue;
        }
        if (v === "@index") {
          if ((O(
            d,
            x,
            "@container"
          ) || []).includes("@index"))
            continue;
          const G = i.compactIri({
            activeCtx: d,
            iri: v,
            relativeTo: { vocab: !0 }
          });
          k(g, G, V);
          continue;
        }
        if (v !== "@graph" && v !== "@list" && v !== "@included" && u(v)) {
          const P = i.compactIri({
            activeCtx: d,
            iri: v,
            relativeTo: { vocab: !0 }
          });
          k(g, P, V);
          continue;
        }
        if (!s(V))
          throw new y(
            "JSON-LD expansion error; expanded value must be an array.",
            "jsonld.SyntaxError"
          );
        if (V.length === 0) {
          const P = i.compactIri({
            activeCtx: d,
            iri: v,
            value: V,
            relativeTo: { vocab: !0 },
            reverse: E
          }), G = d.mappings.has(P) ? d.mappings.get(P)["@nest"] : null;
          let X = g;
          G && (j(d, G, J), p(g[G]) || (g[G] = {}), X = g[G]), k(
            X,
            P,
            V,
            {
              propertyIsArray: !0
            }
          );
        }
        for (const P of V) {
          const G = i.compactIri({
            activeCtx: d,
            iri: v,
            value: P,
            relativeTo: { vocab: !0 },
            reverse: E
          }), X = d.mappings.has(G) ? d.mappings.get(G)["@nest"] : null;
          let R = g;
          X && (j(d, X, J), p(g[X]) || (g[X] = {}), R = g[X]);
          const I = O(
            d,
            G,
            "@container"
          ) || [], S = n(P), B = r(P);
          let $;
          B ? $ = P["@list"] : S && ($ = P["@graph"]);
          let U = await i.compact({
            activeCtx: d,
            activeProperty: G,
            element: B || S ? $ : P,
            options: J
          });
          if (B)
            if (s(U) || (U = [U]), !I.includes("@list"))
              U = {
                [i.compactIri({
                  activeCtx: d,
                  iri: "@list",
                  relativeTo: { vocab: !0 }
                })]: U
              }, "@index" in P && (U[i.compactIri({
                activeCtx: d,
                iri: "@index",
                relativeTo: { vocab: !0 }
              })] = P["@index"]);
            else {
              k(R, G, U, {
                valueIsArray: !0,
                allowDuplicate: !0
              });
              continue;
            }
          if (S)
            if (I.includes("@graph") && (I.includes("@id") || I.includes("@index") && a(P))) {
              let Q;
              R.hasOwnProperty(G) ? Q = R[G] : R[G] = Q = {};
              const W = (I.includes("@id") ? P["@id"] : P["@index"]) || i.compactIri({
                activeCtx: d,
                iri: "@none",
                relativeTo: { vocab: !0 }
              });
              k(
                Q,
                W,
                U,
                {
                  propertyIsArray: !J.compactArrays || I.includes("@set")
                }
              );
            } else I.includes("@graph") && a(P) ? (s(U) && U.length > 1 && (U = { "@included": U }), k(
              R,
              G,
              U,
              {
                propertyIsArray: !J.compactArrays || I.includes("@set")
              }
            )) : (s(U) && U.length === 1 && J.compactArrays && (U = U[0]), U = {
              [i.compactIri({
                activeCtx: d,
                iri: "@graph",
                relativeTo: { vocab: !0 }
              })]: U
            }, "@id" in P && (U[i.compactIri({
              activeCtx: d,
              iri: "@id",
              relativeTo: { vocab: !0 }
            })] = P["@id"]), "@index" in P && (U[i.compactIri({
              activeCtx: d,
              iri: "@index",
              relativeTo: { vocab: !0 }
            })] = P["@index"]), k(
              R,
              G,
              U,
              {
                propertyIsArray: !J.compactArrays || I.includes("@set")
              }
            ));
          else if (I.includes("@language") || I.includes("@index") || I.includes("@id") || I.includes("@type")) {
            let Q;
            R.hasOwnProperty(G) ? Q = R[G] : R[G] = Q = {};
            let W;
            if (I.includes("@language"))
              t(U) && (U = U["@value"]), W = P["@language"];
            else if (I.includes("@index")) {
              const z = O(
                d,
                G,
                "@index"
              ) || "@index", K = i.compactIri(
                { activeCtx: d, iri: z, relativeTo: { vocab: !0 } }
              );
              if (z === "@index")
                W = P["@index"], delete U[K];
              else {
                let C;
                if ([W, ...C] = h(U[z] || []), !f(W))
                  W = null;
                else
                  switch (C.length) {
                    case 0:
                      delete U[z];
                      break;
                    case 1:
                      U[z] = C[0];
                      break;
                    default:
                      U[z] = C;
                      break;
                  }
              }
            } else if (I.includes("@id")) {
              const z = i.compactIri({
                activeCtx: d,
                iri: "@id",
                relativeTo: { vocab: !0 }
              });
              W = U[z], delete U[z];
            } else if (I.includes("@type")) {
              const z = i.compactIri({
                activeCtx: d,
                iri: "@type",
                relativeTo: { vocab: !0 }
              });
              let K;
              switch ([W, ...K] = h(U[z] || []), K.length) {
                case 0:
                  delete U[z];
                  break;
                case 1:
                  U[z] = K[0];
                  break;
                default:
                  U[z] = K;
                  break;
              }
              Object.keys(U).length === 1 && "@id" in P && (U = await i.compact({
                activeCtx: d,
                activeProperty: G,
                element: { "@id": P["@id"] },
                options: J
              }));
            }
            W || (W = i.compactIri({
              activeCtx: d,
              iri: "@none",
              relativeTo: { vocab: !0 }
            })), k(
              Q,
              W,
              U,
              {
                propertyIsArray: I.includes("@set")
              }
            );
          } else {
            const Q = !J.compactArrays || I.includes("@set") || I.includes("@list") || s(U) && U.length === 0 || v === "@list" || v === "@graph";
            k(
              R,
              G,
              U,
              { propertyIsArray: Q }
            );
          }
        }
      }
      return g;
    }
    return m;
  }, i.compactIri = ({
    activeCtx: d,
    iri: x,
    value: m = null,
    relativeTo: J = { vocab: !1 },
    reverse: M = !1,
    base: E = null
  }) => {
    if (x === null)
      return x;
    d.isPropertyTermScoped && d.previousContext && (d = d.previousContext);
    const g = d.getInverse();
    if (u(x) && x in g && "@none" in g[x] && "@type" in g[x]["@none"] && "@none" in g[x]["@none"]["@type"])
      return g[x]["@none"]["@type"]["@none"];
    if (J.vocab && x in g) {
      const q = d["@language"] || "@none", v = [];
      p(m) && "@index" in m && !("@graph" in m) && v.push("@index", "@index@set"), p(m) && "@preserve" in m && (m = m["@preserve"][0]), n(m) ? ("@index" in m && v.push(
        "@graph@index",
        "@graph@index@set",
        "@index",
        "@index@set"
      ), "@id" in m && v.push(
        "@graph@id",
        "@graph@id@set"
      ), v.push("@graph", "@graph@set", "@set"), "@index" in m || v.push(
        "@graph@index",
        "@graph@index@set",
        "@index",
        "@index@set"
      ), "@id" in m || v.push("@graph@id", "@graph@id@set")) : p(m) && !t(m) && v.push("@id", "@id@set", "@type", "@set@type");
      let V = "@language", P = "@null";
      if (M)
        V = "@type", P = "@reverse", v.push("@set");
      else if (r(m)) {
        "@index" in m || v.push("@list");
        const X = m["@list"];
        if (X.length === 0)
          V = "@any", P = "@none";
        else {
          let R = X.length === 0 ? q : null, I = null;
          for (let S = 0; S < X.length; ++S) {
            const B = X[S];
            let $ = "@none", U = "@none";
            if (t(B))
              if ("@direction" in B) {
                const Q = (B["@language"] || "").toLowerCase(), W = B["@direction"];
                $ = `${Q}_${W}`;
              } else "@language" in B ? $ = B["@language"].toLowerCase() : "@type" in B ? U = B["@type"] : $ = "@null";
            else
              U = "@id";
            if (R === null ? R = $ : $ !== R && t(B) && (R = "@none"), I === null ? I = U : U !== I && (I = "@none"), R === "@none" && I === "@none")
              break;
          }
          R = R || "@none", I = I || "@none", I !== "@none" ? (V = "@type", P = I) : P = R;
        }
      } else {
        if (t(m))
          if ("@language" in m && !("@index" in m)) {
            v.push("@language", "@language@set"), P = m["@language"];
            const X = m["@direction"];
            X && (P = `${P}_${X}`);
          } else "@direction" in m && !("@index" in m) ? P = `_${m["@direction"]}` : "@type" in m && (V = "@type", P = m["@type"]);
        else
          V = "@type", P = "@id";
        v.push("@set");
      }
      v.push("@none"), p(m) && !("@index" in m) && v.push("@index", "@index@set"), t(m) && Object.keys(m).length === 1 && v.push("@language", "@language@set");
      const G = c(
        d,
        x,
        m,
        v,
        V,
        P
      );
      if (G !== null)
        return G;
    }
    if (J.vocab && "@vocab" in d) {
      const q = d["@vocab"];
      if (x.indexOf(q) === 0 && x !== q) {
        const v = x.substr(q.length);
        if (!d.mappings.has(v))
          return v;
      }
    }
    let F = null;
    const o = [];
    let T = d.fastCurieMap;
    const A = x.length - 1;
    for (let q = 0; q < A && x[q] in T; ++q)
      T = T[x[q]], "" in T && o.push(T[""][0]);
    for (let q = o.length - 1; q >= 0; --q) {
      const v = o[q], V = v.terms;
      for (const P of V) {
        const G = P + ":" + x.substr(v.iri.length);
        d.mappings.get(P)._prefix && (!d.mappings.has(G) || m === null && d.mappings.get(G)["@id"] === x) && (F === null || e(G, F) < 0) && (F = G);
      }
    }
    if (F !== null)
      return F;
    for (const [q, v] of d.mappings)
      if (v && v._prefix && x.startsWith(q + ":"))
        throw new y(
          `Absolute IRI "${x}" confused with prefix "${q}".`,
          "jsonld.SyntaxError",
          { code: "IRI confused with prefix", context: d }
        );
    if (!J.vocab)
      if ("@base" in d)
        if (d["@base"]) {
          const q = _(D(E, d["@base"]), x);
          return H.test(q) ? `./${q}` : q;
        } else
          return x;
      else
        return _(E, x);
    return x;
  }, i.compactValue = ({ activeCtx: d, activeProperty: x, value: m, options: J }) => {
    if (t(m)) {
      const F = O(d, x, "@type"), o = O(d, x, "@language"), T = O(d, x, "@direction"), A = O(d, x, "@container") || [], q = "@index" in m && !A.includes("@index");
      if (!q && F !== "@none" && (m["@type"] === F || "@language" in m && m["@language"] === o && "@direction" in m && m["@direction"] === T || "@language" in m && m["@language"] === o || "@direction" in m && m["@direction"] === T))
        return m["@value"];
      const v = Object.keys(m).length, V = v === 1 || v === 2 && "@index" in m && !q, P = "@language" in d, G = f(m["@value"]), X = d.mappings.has(x) && d.mappings.get(x)["@language"] === null;
      if (V && F !== "@none" && (!P || !G || X))
        return m["@value"];
      const R = {};
      return q && (R[i.compactIri({
        activeCtx: d,
        iri: "@index",
        relativeTo: { vocab: !0 }
      })] = m["@index"]), "@type" in m ? R[i.compactIri({
        activeCtx: d,
        iri: "@type",
        relativeTo: { vocab: !0 }
      })] = i.compactIri(
        { activeCtx: d, iri: m["@type"], relativeTo: { vocab: !0 } }
      ) : "@language" in m && (R[i.compactIri({
        activeCtx: d,
        iri: "@language",
        relativeTo: { vocab: !0 }
      })] = m["@language"]), "@direction" in m && (R[i.compactIri({
        activeCtx: d,
        iri: "@direction",
        relativeTo: { vocab: !0 }
      })] = m["@direction"]), R[i.compactIri({
        activeCtx: d,
        iri: "@value",
        relativeTo: { vocab: !0 }
      })] = m["@value"], R;
    }
    const M = N(
      d,
      x,
      { vocab: !0 },
      J
    ), E = O(d, x, "@type"), g = i.compactIri({
      activeCtx: d,
      iri: m["@id"],
      relativeTo: { vocab: E === "@vocab" },
      base: J.base
    });
    return E === "@id" || E === "@vocab" || M === "@graph" ? g : {
      [i.compactIri({
        activeCtx: d,
        iri: "@id",
        relativeTo: { vocab: !0 }
      })]: g
    };
  };
  function c(d, x, m, J, M, E) {
    E === null && (E = "@null");
    const g = [];
    if ((E === "@id" || E === "@reverse") && p(m) && "@id" in m) {
      E === "@reverse" && g.push("@reverse");
      const o = i.compactIri(
        { activeCtx: d, iri: m["@id"], relativeTo: { vocab: !0 } }
      );
      d.mappings.has(o) && d.mappings.get(o) && d.mappings.get(o)["@id"] === m["@id"] ? g.push.apply(g, ["@vocab", "@id"]) : g.push.apply(g, ["@id", "@vocab"]);
    } else {
      g.push(E);
      const o = g.find((T) => T.includes("_"));
      o && g.push(o.replace(/^[^_]+_/, "_"));
    }
    g.push("@none");
    const F = d.inverse[x];
    for (const o of J) {
      if (!(o in F))
        continue;
      const T = F[o][M];
      for (const A of g)
        if (A in T)
          return T[A];
    }
    return null;
  }
  function j(d, x, m) {
    if (N(d, x, { vocab: !0 }, m) !== "@nest")
      throw new y(
        "JSON-LD compact error; nested property must have an @nest value resolving to @nest.",
        "jsonld.SyntaxError",
        { code: "invalid @nest value" }
      );
  }
  return Ke;
}
var We, Pt;
function wn() {
  return Pt || (Pt = 1, We = (y) => {
    class s {
      toString() {
        return "[object JsonLdProcessor]";
      }
    }
    return Object.defineProperty(s, "prototype", {
      writable: !1,
      enumerable: !1
    }), Object.defineProperty(s.prototype, "constructor", {
      writable: !0,
      enumerable: !1,
      configurable: !0,
      value: s
    }), s.compact = function(p, f) {
      return arguments.length < 2 ? Promise.reject(
        new TypeError("Could not compact, too few arguments.")
      ) : y.compact(p, f);
    }, s.expand = function(p) {
      return arguments.length < 1 ? Promise.reject(
        new TypeError("Could not expand, too few arguments.")
      ) : y.expand(p);
    }, s.flatten = function(p) {
      return arguments.length < 1 ? Promise.reject(
        new TypeError("Could not flatten, too few arguments.")
      ) : y.flatten(p);
    }, s;
  }), We;
}
/**
 * A JavaScript implementation of the JSON-LD API.
 *
 * @author Dave Longley
 *
 * @license BSD 3-Clause License
 * Copyright (c) 2011-2022 Digital Bazaar, Inc.
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions are met:
 *
 * Redistributions of source code must retain the above copyright notice,
 * this list of conditions and the following disclaimer.
 *
 * Redistributions in binary form must reproduce the above copyright
 * notice, this list of conditions and the following disclaimer in the
 * documentation and/or other materials provided with the distribution.
 *
 * Neither the name of the Digital Bazaar, Inc. nor the names of its
 * contributors may be used to endorse or promote products derived from
 * this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS
 * IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED
 * TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A
 * PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT
 * HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL,
 * SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED
 * TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR
 * PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF
 * LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING
 * NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
 * SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
 */
var Ye, Ut;
function In() {
  if (Ut) return Ye;
  Ut = 1;
  const y = et(), s = on(), p = te(), f = dn(), L = p.IdentifierIssuer, r = ne(), t = Xt(), n = fn(), { expand: a } = hn(), { flatten: b } = pn(), { fromRDF: N } = gn(), { toRDF: O } = vn(), {
    frameMergedOrDefault: u,
    cleanupNull: l
  } = mn(), {
    isArray: w,
    isObject: _,
    isString: D
  } = ee(), {
    isSubjectReference: H
  } = re(), {
    expandIri: k,
    getInitialContext: h,
    process: e,
    processingMode: i
  } = se(), {
    compact: c,
    compactIri: j
  } = bn(), {
    createNodeMap: d,
    createMergedNodeMap: x,
    mergeNodeMaps: m
  } = de(), {
    logEventHandler: J,
    logWarningEventHandler: M,
    safeEventHandler: E,
    setDefaultEventHandler: g,
    setupEventHandler: F,
    strictEventHandler: o,
    unhandledEventHandler: T
  } = ae(), A = function(v) {
    const V = {}, G = new t({ max: 100 });
    v.compact = async function(R, I, S) {
      if (arguments.length < 2)
        throw new TypeError("Could not compact, too few arguments.");
      if (I === null)
        throw new r(
          "The compaction context must not be null.",
          "jsonld.CompactError",
          { code: "invalid local context" }
        );
      if (R === null)
        return null;
      S = X(S, {
        base: D(R) ? R : "",
        compactArrays: !0,
        compactToRelative: !0,
        graph: !1,
        skipExpansion: !1,
        link: !1,
        issuer: new L("_:b"),
        contextResolver: new f(
          { sharedCache: G }
        )
      }), S.link && (S.skipExpansion = !0), S.compactToRelative || delete S.base;
      let B;
      S.skipExpansion ? B = R : B = await v.expand(R, S);
      const $ = await v.processContext(
        h(S),
        I,
        S
      );
      let U = await c({
        activeCtx: $,
        element: B,
        options: S
      });
      S.compactArrays && !S.graph && w(U) ? U.length === 1 ? U = U[0] : U.length === 0 && (U = {}) : S.graph && _(U) && (U = [U]), _(I) && "@context" in I && (I = I["@context"]), I = p.clone(I), w(I) || (I = [I]);
      const Q = I;
      I = [];
      for (let z = 0; z < Q.length; ++z)
        (!_(Q[z]) || Object.keys(Q[z]).length > 0) && I.push(Q[z]);
      const W = I.length > 0;
      if (I.length === 1 && (I = I[0]), w(U)) {
        const z = j({
          activeCtx: $,
          iri: "@graph",
          relativeTo: { vocab: !0 }
        }), K = U;
        U = {}, W && (U["@context"] = I), U[z] = K;
      } else if (_(U) && W) {
        const z = U;
        U = { "@context": I };
        for (const K in z)
          U[K] = z[K];
      }
      return U;
    }, v.expand = async function(R, I) {
      if (arguments.length < 1)
        throw new TypeError("Could not expand, too few arguments.");
      I = X(I, {
        keepFreeFloatingNodes: !1,
        contextResolver: new f(
          { sharedCache: G }
        )
      });
      const S = {}, B = [];
      if ("expandContext" in I) {
        const W = p.clone(I.expandContext);
        _(W) && "@context" in W ? S.expandContext = W : S.expandContext = { "@context": W }, B.push(S.expandContext);
      }
      let $;
      if (!D(R))
        S.input = p.clone(R);
      else {
        const W = await v.get(R, I);
        $ = W.documentUrl, S.input = W.document, W.contextUrl && (S.remoteContext = { "@context": W.contextUrl }, B.push(S.remoteContext));
      }
      "base" in I || (I.base = $ || "");
      let U = h(I);
      for (const W of B)
        U = await e({ activeCtx: U, localCtx: W, options: I });
      let Q = await a({
        activeCtx: U,
        element: S.input,
        options: I
      });
      return _(Q) && "@graph" in Q && Object.keys(Q).length === 1 ? Q = Q["@graph"] : Q === null && (Q = []), w(Q) || (Q = [Q]), Q;
    }, v.flatten = async function(R, I, S) {
      if (arguments.length < 1)
        return new TypeError("Could not flatten, too few arguments.");
      typeof I == "function" ? I = null : I = I || null, S = X(S, {
        base: D(R) ? R : "",
        contextResolver: new f(
          { sharedCache: G }
        )
      });
      const B = await v.expand(R, S), $ = b(B);
      return I === null ? $ : (S.graph = !0, S.skipExpansion = !0, await v.compact($, I, S));
    }, v.frame = async function(R, I, S) {
      if (arguments.length < 2)
        throw new TypeError("Could not frame, too few arguments.");
      if (S = X(S, {
        base: D(R) ? R : "",
        embed: "@once",
        explicit: !1,
        requireAll: !1,
        omitDefault: !1,
        bnodesToClear: [],
        contextResolver: new f(
          { sharedCache: G }
        )
      }), D(I)) {
        const Y = await v.get(I, S);
        if (I = Y.document, Y.contextUrl) {
          let Z = I["@context"];
          Z ? w(Z) ? Z.push(Y.contextUrl) : Z = [Z, Y.contextUrl] : Z = Y.contextUrl, I["@context"] = Z;
        }
      }
      const B = I ? I["@context"] || {} : {}, $ = await v.processContext(
        h(S),
        B,
        S
      );
      S.hasOwnProperty("omitGraph") || (S.omitGraph = i($, 1.1)), S.hasOwnProperty("pruneBlankNodeIdentifiers") || (S.pruneBlankNodeIdentifiers = i($, 1.1));
      const U = await v.expand(R, S), Q = { ...S };
      Q.isFrame = !0, Q.keepFreeFloatingNodes = !0;
      const W = await v.expand(I, Q), z = Object.keys(I).map((Y) => k($, Y, { vocab: !0 }));
      Q.merged = !z.includes("@graph"), Q.is11 = i($, 1.1);
      const K = u(U, W, Q);
      Q.graph = !S.omitGraph, Q.skipExpansion = !0, Q.link = {}, Q.framing = !0;
      let C = await v.compact(K, B, Q);
      return Q.link = {}, C = l(C, Q), C;
    }, v.link = async function(R, I, S) {
      const B = {};
      return I && (B["@context"] = I), B["@embed"] = "@link", v.frame(R, B, S);
    }, v.normalize = v.canonize = async function(R, I) {
      if (arguments.length < 1)
        throw new TypeError("Could not canonize, too few arguments.");
      if (I = X(I, {
        base: D(R) ? R : null,
        algorithm: "URDNA2015",
        skipExpansion: !1,
        safe: !0,
        contextResolver: new f(
          { sharedCache: G }
        )
      }), "inputFormat" in I) {
        if (I.inputFormat !== "application/n-quads" && I.inputFormat !== "application/nquads")
          throw new r(
            "Unknown canonicalization input format.",
            "jsonld.CanonizeError"
          );
        const $ = n.parse(R);
        return y.canonize($, I);
      }
      const S = { ...I };
      delete S.format, S.produceGeneralizedRdf = !1;
      const B = await v.toRDF(R, S);
      return y.canonize(B, I);
    }, v.fromRDF = async function(R, I) {
      if (arguments.length < 1)
        throw new TypeError("Could not convert from RDF, too few arguments.");
      I = X(I, {
        format: D(R) ? "application/n-quads" : void 0
      });
      const { format: S } = I;
      let { rdfParser: B } = I;
      if (S) {
        if (B = B || V[S], !B)
          throw new r(
            "Unknown input format.",
            "jsonld.UnknownFormat",
            { format: S }
          );
      } else
        B = () => R;
      const $ = await B(R);
      return N($, I);
    }, v.toRDF = async function(R, I) {
      if (arguments.length < 1)
        throw new TypeError("Could not convert to RDF, too few arguments.");
      I = X(I, {
        base: D(R) ? R : "",
        skipExpansion: !1,
        contextResolver: new f(
          { sharedCache: G }
        )
      });
      let S;
      I.skipExpansion ? S = R : S = await v.expand(R, I);
      const B = O(S, I);
      if (I.format) {
        if (I.format === "application/n-quads" || I.format === "application/nquads")
          return n.serialize(B);
        throw new r(
          "Unknown output format.",
          "jsonld.UnknownFormat",
          { format: I.format }
        );
      }
      return B;
    }, v.createNodeMap = async function(R, I) {
      if (arguments.length < 1)
        throw new TypeError("Could not create node map, too few arguments.");
      I = X(I, {
        base: D(R) ? R : "",
        contextResolver: new f(
          { sharedCache: G }
        )
      });
      const S = await v.expand(R, I);
      return x(S, I);
    }, v.merge = async function(R, I, S) {
      if (arguments.length < 1)
        throw new TypeError("Could not merge, too few arguments.");
      if (!w(R))
        throw new TypeError('Could not merge, "docs" must be an array.');
      typeof I == "function" ? I = null : I = I || null, S = X(S, {
        contextResolver: new f(
          { sharedCache: G }
        )
      });
      const B = await Promise.all(R.map((Y) => {
        const Z = { ...S };
        return v.expand(Y, Z);
      }));
      let $ = !0;
      "mergeNodes" in S && ($ = S.mergeNodes);
      const U = S.issuer || new L("_:b"), Q = { "@default": {} };
      for (let Y = 0; Y < B.length; ++Y) {
        const Z = p.relabelBlankNodes(B[Y], {
          issuer: new L("_:b" + Y + "-")
        }), oe = $ || Y === 0 ? Q : { "@default": {} };
        if (d(Z, oe, "@default", U), oe !== Q)
          for (const le in oe) {
            const fe = oe[le];
            if (!(le in Q)) {
              Q[le] = fe;
              continue;
            }
            const nt = Q[le];
            for (const he in fe)
              he in nt || (nt[he] = fe[he]);
          }
      }
      const W = m(Q), z = [], K = Object.keys(W).sort();
      for (let Y = 0; Y < K.length; ++Y) {
        const Z = W[K[Y]];
        H(Z) || z.push(Z);
      }
      return I === null ? z : (S.graph = !0, S.skipExpansion = !0, await v.compact(z, I, S));
    }, Object.defineProperty(v, "documentLoader", {
      get: () => v._documentLoader,
      set: (R) => v._documentLoader = R
    }), v.documentLoader = async (R) => {
      throw new r(
        "Could not retrieve a JSON-LD document from the URL. URL dereferencing not implemented.",
        "jsonld.LoadDocumentError",
        { code: "loading document failed", url: R }
      );
    }, v.get = async function(R, I) {
      let S;
      typeof I.documentLoader == "function" ? S = I.documentLoader : S = v.documentLoader;
      const B = await S(R);
      try {
        if (!B.document)
          throw new r(
            "No remote document found at the given URL.",
            "jsonld.NullRemoteDocument"
          );
        D(B.document) && (B.document = JSON.parse(B.document));
      } catch ($) {
        throw new r(
          "Could not retrieve a JSON-LD document from the URL.",
          "jsonld.LoadDocumentError",
          {
            code: "loading document failed",
            cause: $,
            remoteDoc: B
          }
        );
      }
      return B;
    }, v.processContext = async function(R, I, S) {
      return S = X(S, {
        base: "",
        contextResolver: new f(
          { sharedCache: G }
        )
      }), I === null ? h(S) : (I = p.clone(I), _(I) && "@context" in I || (I = { "@context": I }), e({ activeCtx: R, localCtx: I, options: S }));
    }, v.getContextValue = se().getContextValue, v.documentLoaders = {}, v.useDocumentLoader = function(R) {
      if (!(R in v.documentLoaders))
        throw new r(
          'Unknown document loader type: "' + R + '"',
          "jsonld.UnknownDocumentLoader",
          { type: R }
        );
      v.documentLoader = v.documentLoaders[R].apply(
        v,
        Array.prototype.slice.call(arguments, 1)
      );
    }, v.registerRDFParser = function(R, I) {
      V[R] = I;
    }, v.unregisterRDFParser = function(R) {
      delete V[R];
    }, v.registerRDFParser("application/n-quads", n.parse), v.registerRDFParser("application/nquads", n.parse), v.url = ie(), v.logEventHandler = J, v.logWarningEventHandler = M, v.safeEventHandler = E, v.setDefaultEventHandler = g, v.strictEventHandler = o, v.unhandledEventHandler = T, v.util = p, Object.assign(v, p), v.promises = v, v.RequestQueue = $t(), v.JsonLdProcessor = wn()(v), s.setupGlobals(v), s.setupDocumentLoaders(v);
    function X(R, {
      documentLoader: I = v.documentLoader,
      ...S
    }) {
      if (R && "compactionMap" in R)
        throw new r(
          '"compactionMap" not supported.',
          "jsonld.OptionsError"
        );
      if (R && "expansionMap" in R)
        throw new r(
          '"expansionMap" not supported.',
          "jsonld.OptionsError"
        );
      return Object.assign(
        {},
        { documentLoader: I },
        S,
        R,
        { eventHandler: F({ options: R }) }
      );
    }
    return v;
  }, q = function() {
    return A(function() {
      return q();
    });
  };
  return A(q), Ye = q, Ye;
}
var Qt = In();
const xn = /* @__PURE__ */ Wt(Qt), Tn = /* @__PURE__ */ Kt({
  __proto__: null,
  default: xn
}, [Qt]);
export {
  Tn as j
};
