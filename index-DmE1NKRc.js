var Gn = Object.defineProperty;
var Hn = (l, e, t) => e in l ? Gn(l, e, { enumerable: !0, configurable: !0, writable: !0, value: t }) : l[e] = t;
var qe = (l, e, t) => Hn(l, typeof e != "symbol" ? e + "" : e, t);
var Ct = {}, st = {}, vr;
function zn() {
  if (vr) return st;
  vr = 1, st.byteLength = o, st.toByteArray = p, st.fromByteArray = P;
  for (var l = [], e = [], t = typeof Uint8Array < "u" ? Uint8Array : Array, r = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", s = 0, a = r.length; s < a; ++s)
    l[s] = r[s], e[r.charCodeAt(s)] = s;
  e[45] = 62, e[95] = 63;
  function f(j) {
    var T = j.length;
    if (T % 4 > 0)
      throw new Error("Invalid string. Length must be a multiple of 4");
    var v = j.indexOf("=");
    v === -1 && (v = T);
    var y = v === T ? 0 : 4 - v % 4;
    return [v, y];
  }
  function o(j) {
    var T = f(j), v = T[0], y = T[1];
    return (v + y) * 3 / 4 - y;
  }
  function h(j, T, v) {
    return (T + v) * 3 / 4 - v;
  }
  function p(j) {
    var T, v = f(j), y = v[0], b = v[1], x = new t(h(j, y, b)), m = 0, B = b > 0 ? y - 4 : y, R;
    for (R = 0; R < B; R += 4)
      T = e[j.charCodeAt(R)] << 18 | e[j.charCodeAt(R + 1)] << 12 | e[j.charCodeAt(R + 2)] << 6 | e[j.charCodeAt(R + 3)], x[m++] = T >> 16 & 255, x[m++] = T >> 8 & 255, x[m++] = T & 255;
    return b === 2 && (T = e[j.charCodeAt(R)] << 2 | e[j.charCodeAt(R + 1)] >> 4, x[m++] = T & 255), b === 1 && (T = e[j.charCodeAt(R)] << 10 | e[j.charCodeAt(R + 1)] << 4 | e[j.charCodeAt(R + 2)] >> 2, x[m++] = T >> 8 & 255, x[m++] = T & 255), x;
  }
  function w(j) {
    return l[j >> 18 & 63] + l[j >> 12 & 63] + l[j >> 6 & 63] + l[j & 63];
  }
  function S(j, T, v) {
    for (var y, b = [], x = T; x < v; x += 3)
      y = (j[x] << 16 & 16711680) + (j[x + 1] << 8 & 65280) + (j[x + 2] & 255), b.push(w(y));
    return b.join("");
  }
  function P(j) {
    for (var T, v = j.length, y = v % 3, b = [], x = 16383, m = 0, B = v - y; m < B; m += x)
      b.push(S(j, m, m + x > B ? B : m + x));
    return y === 1 ? (T = j[v - 1], b.push(
      l[T >> 2] + l[T << 4 & 63] + "=="
    )) : y === 2 && (T = (j[v - 2] << 8) + j[v - 1], b.push(
      l[T >> 10] + l[T >> 4 & 63] + l[T << 2 & 63] + "="
    )), b.join("");
  }
  return st;
}
var bt = {};
/*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> */
var Tr;
function Qn() {
  return Tr || (Tr = 1, bt.read = function(l, e, t, r, s) {
    var a, f, o = s * 8 - r - 1, h = (1 << o) - 1, p = h >> 1, w = -7, S = t ? s - 1 : 0, P = t ? -1 : 1, j = l[e + S];
    for (S += P, a = j & (1 << -w) - 1, j >>= -w, w += o; w > 0; a = a * 256 + l[e + S], S += P, w -= 8)
      ;
    for (f = a & (1 << -w) - 1, a >>= -w, w += r; w > 0; f = f * 256 + l[e + S], S += P, w -= 8)
      ;
    if (a === 0)
      a = 1 - p;
    else {
      if (a === h)
        return f ? NaN : (j ? -1 : 1) * (1 / 0);
      f = f + Math.pow(2, r), a = a - p;
    }
    return (j ? -1 : 1) * f * Math.pow(2, a - r);
  }, bt.write = function(l, e, t, r, s, a) {
    var f, o, h, p = a * 8 - s - 1, w = (1 << p) - 1, S = w >> 1, P = s === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0, j = r ? 0 : a - 1, T = r ? 1 : -1, v = e < 0 || e === 0 && 1 / e < 0 ? 1 : 0;
    for (e = Math.abs(e), isNaN(e) || e === 1 / 0 ? (o = isNaN(e) ? 1 : 0, f = w) : (f = Math.floor(Math.log(e) / Math.LN2), e * (h = Math.pow(2, -f)) < 1 && (f--, h *= 2), f + S >= 1 ? e += P / h : e += P * Math.pow(2, 1 - S), e * h >= 2 && (f++, h /= 2), f + S >= w ? (o = 0, f = w) : f + S >= 1 ? (o = (e * h - 1) * Math.pow(2, s), f = f + S) : (o = e * Math.pow(2, S - 1) * Math.pow(2, s), f = 0)); s >= 8; l[t + j] = o & 255, j += T, o /= 256, s -= 8)
      ;
    for (f = f << s | o, p += s; p > 0; l[t + j] = f & 255, j += T, f /= 256, p -= 8)
      ;
    l[t + j - T] |= v * 128;
  }), bt;
}
/*!
 * The buffer module from node.js, for the browser.
 *
 * @author   Feross Aboukhadijeh <https://feross.org>
 * @license  MIT
 */
var Nr;
function $e() {
  return Nr || (Nr = 1, (function(l) {
    const e = zn(), t = Qn(), r = typeof Symbol == "function" && typeof Symbol.for == "function" ? Symbol.for("nodejs.util.inspect.custom") : null;
    l.Buffer = o, l.SlowBuffer = x, l.INSPECT_MAX_BYTES = 50;
    const s = 2147483647;
    l.kMaxLength = s, o.TYPED_ARRAY_SUPPORT = a(), !o.TYPED_ARRAY_SUPPORT && typeof console < "u" && typeof console.error == "function" && console.error(
      "This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support."
    );
    function a() {
      try {
        const u = new Uint8Array(1), n = { foo: function() {
          return 42;
        } };
        return Object.setPrototypeOf(n, Uint8Array.prototype), Object.setPrototypeOf(u, n), u.foo() === 42;
      } catch {
        return !1;
      }
    }
    Object.defineProperty(o.prototype, "parent", {
      enumerable: !0,
      get: function() {
        if (o.isBuffer(this))
          return this.buffer;
      }
    }), Object.defineProperty(o.prototype, "offset", {
      enumerable: !0,
      get: function() {
        if (o.isBuffer(this))
          return this.byteOffset;
      }
    });
    function f(u) {
      if (u > s)
        throw new RangeError('The value "' + u + '" is invalid for option "size"');
      const n = new Uint8Array(u);
      return Object.setPrototypeOf(n, o.prototype), n;
    }
    function o(u, n, i) {
      if (typeof u == "number") {
        if (typeof n == "string")
          throw new TypeError(
            'The "string" argument must be of type string. Received type number'
          );
        return S(u);
      }
      return h(u, n, i);
    }
    o.poolSize = 8192;
    function h(u, n, i) {
      if (typeof u == "string")
        return P(u, n);
      if (ArrayBuffer.isView(u))
        return T(u);
      if (u == null)
        throw new TypeError(
          "The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof u
        );
      if ($(u, ArrayBuffer) || u && $(u.buffer, ArrayBuffer) || typeof SharedArrayBuffer < "u" && ($(u, SharedArrayBuffer) || u && $(u.buffer, SharedArrayBuffer)))
        return v(u, n, i);
      if (typeof u == "number")
        throw new TypeError(
          'The "value" argument must not be of type number. Received type number'
        );
      const d = u.valueOf && u.valueOf();
      if (d != null && d !== u)
        return o.from(d, n, i);
      const E = y(u);
      if (E) return E;
      if (typeof Symbol < "u" && Symbol.toPrimitive != null && typeof u[Symbol.toPrimitive] == "function")
        return o.from(u[Symbol.toPrimitive]("string"), n, i);
      throw new TypeError(
        "The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof u
      );
    }
    o.from = function(u, n, i) {
      return h(u, n, i);
    }, Object.setPrototypeOf(o.prototype, Uint8Array.prototype), Object.setPrototypeOf(o, Uint8Array);
    function p(u) {
      if (typeof u != "number")
        throw new TypeError('"size" argument must be of type number');
      if (u < 0)
        throw new RangeError('The value "' + u + '" is invalid for option "size"');
    }
    function w(u, n, i) {
      return p(u), u <= 0 ? f(u) : n !== void 0 ? typeof i == "string" ? f(u).fill(n, i) : f(u).fill(n) : f(u);
    }
    o.alloc = function(u, n, i) {
      return w(u, n, i);
    };
    function S(u) {
      return p(u), f(u < 0 ? 0 : b(u) | 0);
    }
    o.allocUnsafe = function(u) {
      return S(u);
    }, o.allocUnsafeSlow = function(u) {
      return S(u);
    };
    function P(u, n) {
      if ((typeof n != "string" || n === "") && (n = "utf8"), !o.isEncoding(n))
        throw new TypeError("Unknown encoding: " + n);
      const i = m(u, n) | 0;
      let d = f(i);
      const E = d.write(u, n);
      return E !== i && (d = d.slice(0, E)), d;
    }
    function j(u) {
      const n = u.length < 0 ? 0 : b(u.length) | 0, i = f(n);
      for (let d = 0; d < n; d += 1)
        i[d] = u[d] & 255;
      return i;
    }
    function T(u) {
      if ($(u, Uint8Array)) {
        const n = new Uint8Array(u);
        return v(n.buffer, n.byteOffset, n.byteLength);
      }
      return j(u);
    }
    function v(u, n, i) {
      if (n < 0 || u.byteLength < n)
        throw new RangeError('"offset" is outside of buffer bounds');
      if (u.byteLength < n + (i || 0))
        throw new RangeError('"length" is outside of buffer bounds');
      let d;
      return n === void 0 && i === void 0 ? d = new Uint8Array(u) : i === void 0 ? d = new Uint8Array(u, n) : d = new Uint8Array(u, n, i), Object.setPrototypeOf(d, o.prototype), d;
    }
    function y(u) {
      if (o.isBuffer(u)) {
        const n = b(u.length) | 0, i = f(n);
        return i.length === 0 || u.copy(i, 0, 0, n), i;
      }
      if (u.length !== void 0)
        return typeof u.length != "number" || me(u.length) ? f(0) : j(u);
      if (u.type === "Buffer" && Array.isArray(u.data))
        return j(u.data);
    }
    function b(u) {
      if (u >= s)
        throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + s.toString(16) + " bytes");
      return u | 0;
    }
    function x(u) {
      return +u != u && (u = 0), o.alloc(+u);
    }
    o.isBuffer = function(n) {
      return n != null && n._isBuffer === !0 && n !== o.prototype;
    }, o.compare = function(n, i) {
      if ($(n, Uint8Array) && (n = o.from(n, n.offset, n.byteLength)), $(i, Uint8Array) && (i = o.from(i, i.offset, i.byteLength)), !o.isBuffer(n) || !o.isBuffer(i))
        throw new TypeError(
          'The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array'
        );
      if (n === i) return 0;
      let d = n.length, E = i.length;
      for (let k = 0, W = Math.min(d, E); k < W; ++k)
        if (n[k] !== i[k]) {
          d = n[k], E = i[k];
          break;
        }
      return d < E ? -1 : E < d ? 1 : 0;
    }, o.isEncoding = function(n) {
      switch (String(n).toLowerCase()) {
        case "hex":
        case "utf8":
        case "utf-8":
        case "ascii":
        case "latin1":
        case "binary":
        case "base64":
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return !0;
        default:
          return !1;
      }
    }, o.concat = function(n, i) {
      if (!Array.isArray(n))
        throw new TypeError('"list" argument must be an Array of Buffers');
      if (n.length === 0)
        return o.alloc(0);
      let d;
      if (i === void 0)
        for (i = 0, d = 0; d < n.length; ++d)
          i += n[d].length;
      const E = o.allocUnsafe(i);
      let k = 0;
      for (d = 0; d < n.length; ++d) {
        let W = n[d];
        if ($(W, Uint8Array))
          k + W.length > E.length ? (o.isBuffer(W) || (W = o.from(W)), W.copy(E, k)) : Uint8Array.prototype.set.call(
            E,
            W,
            k
          );
        else if (o.isBuffer(W))
          W.copy(E, k);
        else
          throw new TypeError('"list" argument must be an Array of Buffers');
        k += W.length;
      }
      return E;
    };
    function m(u, n) {
      if (o.isBuffer(u))
        return u.length;
      if (ArrayBuffer.isView(u) || $(u, ArrayBuffer))
        return u.byteLength;
      if (typeof u != "string")
        throw new TypeError(
          'The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' + typeof u
        );
      const i = u.length, d = arguments.length > 2 && arguments[2] === !0;
      if (!d && i === 0) return 0;
      let E = !1;
      for (; ; )
        switch (n) {
          case "ascii":
          case "latin1":
          case "binary":
            return i;
          case "utf8":
          case "utf-8":
            return X(u).length;
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return i * 2;
          case "hex":
            return i >>> 1;
          case "base64":
            return Q(u).length;
          default:
            if (E)
              return d ? -1 : X(u).length;
            n = ("" + n).toLowerCase(), E = !0;
        }
    }
    o.byteLength = m;
    function B(u, n, i) {
      let d = !1;
      if ((n === void 0 || n < 0) && (n = 0), n > this.length || ((i === void 0 || i > this.length) && (i = this.length), i <= 0) || (i >>>= 0, n >>>= 0, i <= n))
        return "";
      for (u || (u = "utf8"); ; )
        switch (u) {
          case "hex":
            return ae(this, n, i);
          case "utf8":
          case "utf-8":
            return ne(this, n, i);
          case "ascii":
            return ye(this, n, i);
          case "latin1":
          case "binary":
            return q(this, n, i);
          case "base64":
            return L(this, n, i);
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return g(this, n, i);
          default:
            if (d) throw new TypeError("Unknown encoding: " + u);
            u = (u + "").toLowerCase(), d = !0;
        }
    }
    o.prototype._isBuffer = !0;
    function R(u, n, i) {
      const d = u[n];
      u[n] = u[i], u[i] = d;
    }
    o.prototype.swap16 = function() {
      const n = this.length;
      if (n % 2 !== 0)
        throw new RangeError("Buffer size must be a multiple of 16-bits");
      for (let i = 0; i < n; i += 2)
        R(this, i, i + 1);
      return this;
    }, o.prototype.swap32 = function() {
      const n = this.length;
      if (n % 4 !== 0)
        throw new RangeError("Buffer size must be a multiple of 32-bits");
      for (let i = 0; i < n; i += 4)
        R(this, i, i + 3), R(this, i + 1, i + 2);
      return this;
    }, o.prototype.swap64 = function() {
      const n = this.length;
      if (n % 8 !== 0)
        throw new RangeError("Buffer size must be a multiple of 64-bits");
      for (let i = 0; i < n; i += 8)
        R(this, i, i + 7), R(this, i + 1, i + 6), R(this, i + 2, i + 5), R(this, i + 3, i + 4);
      return this;
    }, o.prototype.toString = function() {
      const n = this.length;
      return n === 0 ? "" : arguments.length === 0 ? ne(this, 0, n) : B.apply(this, arguments);
    }, o.prototype.toLocaleString = o.prototype.toString, o.prototype.equals = function(n) {
      if (!o.isBuffer(n)) throw new TypeError("Argument must be a Buffer");
      return this === n ? !0 : o.compare(this, n) === 0;
    }, o.prototype.inspect = function() {
      let n = "";
      const i = l.INSPECT_MAX_BYTES;
      return n = this.toString("hex", 0, i).replace(/(.{2})/g, "$1 ").trim(), this.length > i && (n += " ... "), "<Buffer " + n + ">";
    }, r && (o.prototype[r] = o.prototype.inspect), o.prototype.compare = function(n, i, d, E, k) {
      if ($(n, Uint8Array) && (n = o.from(n, n.offset, n.byteLength)), !o.isBuffer(n))
        throw new TypeError(
          'The "target" argument must be one of type Buffer or Uint8Array. Received type ' + typeof n
        );
      if (i === void 0 && (i = 0), d === void 0 && (d = n ? n.length : 0), E === void 0 && (E = 0), k === void 0 && (k = this.length), i < 0 || d > n.length || E < 0 || k > this.length)
        throw new RangeError("out of range index");
      if (E >= k && i >= d)
        return 0;
      if (E >= k)
        return -1;
      if (i >= d)
        return 1;
      if (i >>>= 0, d >>>= 0, E >>>= 0, k >>>= 0, this === n) return 0;
      let W = k - E, be = d - i;
      const Ie = Math.min(W, be), Se = this.slice(E, k), Re = n.slice(i, d);
      for (let Ee = 0; Ee < Ie; ++Ee)
        if (Se[Ee] !== Re[Ee]) {
          W = Se[Ee], be = Re[Ee];
          break;
        }
      return W < be ? -1 : be < W ? 1 : 0;
    };
    function z(u, n, i, d, E) {
      if (u.length === 0) return -1;
      if (typeof i == "string" ? (d = i, i = 0) : i > 2147483647 ? i = 2147483647 : i < -2147483648 && (i = -2147483648), i = +i, me(i) && (i = E ? 0 : u.length - 1), i < 0 && (i = u.length + i), i >= u.length) {
        if (E) return -1;
        i = u.length - 1;
      } else if (i < 0)
        if (E) i = 0;
        else return -1;
      if (typeof n == "string" && (n = o.from(n, d)), o.isBuffer(n))
        return n.length === 0 ? -1 : K(u, n, i, d, E);
      if (typeof n == "number")
        return n = n & 255, typeof Uint8Array.prototype.indexOf == "function" ? E ? Uint8Array.prototype.indexOf.call(u, n, i) : Uint8Array.prototype.lastIndexOf.call(u, n, i) : K(u, [n], i, d, E);
      throw new TypeError("val must be string, number or Buffer");
    }
    function K(u, n, i, d, E) {
      let k = 1, W = u.length, be = n.length;
      if (d !== void 0 && (d = String(d).toLowerCase(), d === "ucs2" || d === "ucs-2" || d === "utf16le" || d === "utf-16le")) {
        if (u.length < 2 || n.length < 2)
          return -1;
        k = 2, W /= 2, be /= 2, i /= 2;
      }
      function Ie(Re, Ee) {
        return k === 1 ? Re[Ee] : Re.readUInt16BE(Ee * k);
      }
      let Se;
      if (E) {
        let Re = -1;
        for (Se = i; Se < W; Se++)
          if (Ie(u, Se) === Ie(n, Re === -1 ? 0 : Se - Re)) {
            if (Re === -1 && (Re = Se), Se - Re + 1 === be) return Re * k;
          } else
            Re !== -1 && (Se -= Se - Re), Re = -1;
      } else
        for (i + be > W && (i = W - be), Se = i; Se >= 0; Se--) {
          let Re = !0;
          for (let Ee = 0; Ee < be; Ee++)
            if (Ie(u, Se + Ee) !== Ie(n, Ee)) {
              Re = !1;
              break;
            }
          if (Re) return Se;
        }
      return -1;
    }
    o.prototype.includes = function(n, i, d) {
      return this.indexOf(n, i, d) !== -1;
    }, o.prototype.indexOf = function(n, i, d) {
      return z(this, n, i, d, !0);
    }, o.prototype.lastIndexOf = function(n, i, d) {
      return z(this, n, i, d, !1);
    };
    function G(u, n, i, d) {
      i = Number(i) || 0;
      const E = u.length - i;
      d ? (d = Number(d), d > E && (d = E)) : d = E;
      const k = n.length;
      d > k / 2 && (d = k / 2);
      let W;
      for (W = 0; W < d; ++W) {
        const be = parseInt(n.substr(W * 2, 2), 16);
        if (me(be)) return W;
        u[i + W] = be;
      }
      return W;
    }
    function fe(u, n, i, d) {
      return Y(X(n, u.length - i), u, i, d);
    }
    function F(u, n, i, d) {
      return Y(Z(n), u, i, d);
    }
    function O(u, n, i, d) {
      return Y(Q(n), u, i, d);
    }
    function V(u, n, i, d) {
      return Y(A(n, u.length - i), u, i, d);
    }
    o.prototype.write = function(n, i, d, E) {
      if (i === void 0)
        E = "utf8", d = this.length, i = 0;
      else if (d === void 0 && typeof i == "string")
        E = i, d = this.length, i = 0;
      else if (isFinite(i))
        i = i >>> 0, isFinite(d) ? (d = d >>> 0, E === void 0 && (E = "utf8")) : (E = d, d = void 0);
      else
        throw new Error(
          "Buffer.write(string, encoding, offset[, length]) is no longer supported"
        );
      const k = this.length - i;
      if ((d === void 0 || d > k) && (d = k), n.length > 0 && (d < 0 || i < 0) || i > this.length)
        throw new RangeError("Attempt to write outside buffer bounds");
      E || (E = "utf8");
      let W = !1;
      for (; ; )
        switch (E) {
          case "hex":
            return G(this, n, i, d);
          case "utf8":
          case "utf-8":
            return fe(this, n, i, d);
          case "ascii":
          case "latin1":
          case "binary":
            return F(this, n, i, d);
          case "base64":
            return O(this, n, i, d);
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return V(this, n, i, d);
          default:
            if (W) throw new TypeError("Unknown encoding: " + E);
            E = ("" + E).toLowerCase(), W = !0;
        }
    }, o.prototype.toJSON = function() {
      return {
        type: "Buffer",
        data: Array.prototype.slice.call(this._arr || this, 0)
      };
    };
    function L(u, n, i) {
      return n === 0 && i === u.length ? e.fromByteArray(u) : e.fromByteArray(u.slice(n, i));
    }
    function ne(u, n, i) {
      i = Math.min(u.length, i);
      const d = [];
      let E = n;
      for (; E < i; ) {
        const k = u[E];
        let W = null, be = k > 239 ? 4 : k > 223 ? 3 : k > 191 ? 2 : 1;
        if (E + be <= i) {
          let Ie, Se, Re, Ee;
          switch (be) {
            case 1:
              k < 128 && (W = k);
              break;
            case 2:
              Ie = u[E + 1], (Ie & 192) === 128 && (Ee = (k & 31) << 6 | Ie & 63, Ee > 127 && (W = Ee));
              break;
            case 3:
              Ie = u[E + 1], Se = u[E + 2], (Ie & 192) === 128 && (Se & 192) === 128 && (Ee = (k & 15) << 12 | (Ie & 63) << 6 | Se & 63, Ee > 2047 && (Ee < 55296 || Ee > 57343) && (W = Ee));
              break;
            case 4:
              Ie = u[E + 1], Se = u[E + 2], Re = u[E + 3], (Ie & 192) === 128 && (Se & 192) === 128 && (Re & 192) === 128 && (Ee = (k & 15) << 18 | (Ie & 63) << 12 | (Se & 63) << 6 | Re & 63, Ee > 65535 && Ee < 1114112 && (W = Ee));
          }
        }
        W === null ? (W = 65533, be = 1) : W > 65535 && (W -= 65536, d.push(W >>> 10 & 1023 | 55296), W = 56320 | W & 1023), d.push(W), E += be;
      }
      return ue(d);
    }
    const se = 4096;
    function ue(u) {
      const n = u.length;
      if (n <= se)
        return String.fromCharCode.apply(String, u);
      let i = "", d = 0;
      for (; d < n; )
        i += String.fromCharCode.apply(
          String,
          u.slice(d, d += se)
        );
      return i;
    }
    function ye(u, n, i) {
      let d = "";
      i = Math.min(u.length, i);
      for (let E = n; E < i; ++E)
        d += String.fromCharCode(u[E] & 127);
      return d;
    }
    function q(u, n, i) {
      let d = "";
      i = Math.min(u.length, i);
      for (let E = n; E < i; ++E)
        d += String.fromCharCode(u[E]);
      return d;
    }
    function ae(u, n, i) {
      const d = u.length;
      (!n || n < 0) && (n = 0), (!i || i < 0 || i > d) && (i = d);
      let E = "";
      for (let k = n; k < i; ++k)
        E += Te[u[k]];
      return E;
    }
    function g(u, n, i) {
      const d = u.slice(n, i);
      let E = "";
      for (let k = 0; k < d.length - 1; k += 2)
        E += String.fromCharCode(d[k] + d[k + 1] * 256);
      return E;
    }
    o.prototype.slice = function(n, i) {
      const d = this.length;
      n = ~~n, i = i === void 0 ? d : ~~i, n < 0 ? (n += d, n < 0 && (n = 0)) : n > d && (n = d), i < 0 ? (i += d, i < 0 && (i = 0)) : i > d && (i = d), i < n && (i = n);
      const E = this.subarray(n, i);
      return Object.setPrototypeOf(E, o.prototype), E;
    };
    function M(u, n, i) {
      if (u % 1 !== 0 || u < 0) throw new RangeError("offset is not uint");
      if (u + n > i) throw new RangeError("Trying to access beyond buffer length");
    }
    o.prototype.readUintLE = o.prototype.readUIntLE = function(n, i, d) {
      n = n >>> 0, i = i >>> 0, d || M(n, i, this.length);
      let E = this[n], k = 1, W = 0;
      for (; ++W < i && (k *= 256); )
        E += this[n + W] * k;
      return E;
    }, o.prototype.readUintBE = o.prototype.readUIntBE = function(n, i, d) {
      n = n >>> 0, i = i >>> 0, d || M(n, i, this.length);
      let E = this[n + --i], k = 1;
      for (; i > 0 && (k *= 256); )
        E += this[n + --i] * k;
      return E;
    }, o.prototype.readUint8 = o.prototype.readUInt8 = function(n, i) {
      return n = n >>> 0, i || M(n, 1, this.length), this[n];
    }, o.prototype.readUint16LE = o.prototype.readUInt16LE = function(n, i) {
      return n = n >>> 0, i || M(n, 2, this.length), this[n] | this[n + 1] << 8;
    }, o.prototype.readUint16BE = o.prototype.readUInt16BE = function(n, i) {
      return n = n >>> 0, i || M(n, 2, this.length), this[n] << 8 | this[n + 1];
    }, o.prototype.readUint32LE = o.prototype.readUInt32LE = function(n, i) {
      return n = n >>> 0, i || M(n, 4, this.length), (this[n] | this[n + 1] << 8 | this[n + 2] << 16) + this[n + 3] * 16777216;
    }, o.prototype.readUint32BE = o.prototype.readUInt32BE = function(n, i) {
      return n = n >>> 0, i || M(n, 4, this.length), this[n] * 16777216 + (this[n + 1] << 16 | this[n + 2] << 8 | this[n + 3]);
    }, o.prototype.readBigUInt64LE = we(function(n) {
      n = n >>> 0, I(n, "offset");
      const i = this[n], d = this[n + 7];
      (i === void 0 || d === void 0) && N(n, this.length - 8);
      const E = i + this[++n] * 2 ** 8 + this[++n] * 2 ** 16 + this[++n] * 2 ** 24, k = this[++n] + this[++n] * 2 ** 8 + this[++n] * 2 ** 16 + d * 2 ** 24;
      return BigInt(E) + (BigInt(k) << BigInt(32));
    }), o.prototype.readBigUInt64BE = we(function(n) {
      n = n >>> 0, I(n, "offset");
      const i = this[n], d = this[n + 7];
      (i === void 0 || d === void 0) && N(n, this.length - 8);
      const E = i * 2 ** 24 + this[++n] * 2 ** 16 + this[++n] * 2 ** 8 + this[++n], k = this[++n] * 2 ** 24 + this[++n] * 2 ** 16 + this[++n] * 2 ** 8 + d;
      return (BigInt(E) << BigInt(32)) + BigInt(k);
    }), o.prototype.readIntLE = function(n, i, d) {
      n = n >>> 0, i = i >>> 0, d || M(n, i, this.length);
      let E = this[n], k = 1, W = 0;
      for (; ++W < i && (k *= 256); )
        E += this[n + W] * k;
      return k *= 128, E >= k && (E -= Math.pow(2, 8 * i)), E;
    }, o.prototype.readIntBE = function(n, i, d) {
      n = n >>> 0, i = i >>> 0, d || M(n, i, this.length);
      let E = i, k = 1, W = this[n + --E];
      for (; E > 0 && (k *= 256); )
        W += this[n + --E] * k;
      return k *= 128, W >= k && (W -= Math.pow(2, 8 * i)), W;
    }, o.prototype.readInt8 = function(n, i) {
      return n = n >>> 0, i || M(n, 1, this.length), this[n] & 128 ? (255 - this[n] + 1) * -1 : this[n];
    }, o.prototype.readInt16LE = function(n, i) {
      n = n >>> 0, i || M(n, 2, this.length);
      const d = this[n] | this[n + 1] << 8;
      return d & 32768 ? d | 4294901760 : d;
    }, o.prototype.readInt16BE = function(n, i) {
      n = n >>> 0, i || M(n, 2, this.length);
      const d = this[n + 1] | this[n] << 8;
      return d & 32768 ? d | 4294901760 : d;
    }, o.prototype.readInt32LE = function(n, i) {
      return n = n >>> 0, i || M(n, 4, this.length), this[n] | this[n + 1] << 8 | this[n + 2] << 16 | this[n + 3] << 24;
    }, o.prototype.readInt32BE = function(n, i) {
      return n = n >>> 0, i || M(n, 4, this.length), this[n] << 24 | this[n + 1] << 16 | this[n + 2] << 8 | this[n + 3];
    }, o.prototype.readBigInt64LE = we(function(n) {
      n = n >>> 0, I(n, "offset");
      const i = this[n], d = this[n + 7];
      (i === void 0 || d === void 0) && N(n, this.length - 8);
      const E = this[n + 4] + this[n + 5] * 2 ** 8 + this[n + 6] * 2 ** 16 + (d << 24);
      return (BigInt(E) << BigInt(32)) + BigInt(i + this[++n] * 2 ** 8 + this[++n] * 2 ** 16 + this[++n] * 2 ** 24);
    }), o.prototype.readBigInt64BE = we(function(n) {
      n = n >>> 0, I(n, "offset");
      const i = this[n], d = this[n + 7];
      (i === void 0 || d === void 0) && N(n, this.length - 8);
      const E = (i << 24) + // Overflow
      this[++n] * 2 ** 16 + this[++n] * 2 ** 8 + this[++n];
      return (BigInt(E) << BigInt(32)) + BigInt(this[++n] * 2 ** 24 + this[++n] * 2 ** 16 + this[++n] * 2 ** 8 + d);
    }), o.prototype.readFloatLE = function(n, i) {
      return n = n >>> 0, i || M(n, 4, this.length), t.read(this, n, !0, 23, 4);
    }, o.prototype.readFloatBE = function(n, i) {
      return n = n >>> 0, i || M(n, 4, this.length), t.read(this, n, !1, 23, 4);
    }, o.prototype.readDoubleLE = function(n, i) {
      return n = n >>> 0, i || M(n, 8, this.length), t.read(this, n, !0, 52, 8);
    }, o.prototype.readDoubleBE = function(n, i) {
      return n = n >>> 0, i || M(n, 8, this.length), t.read(this, n, !1, 52, 8);
    };
    function J(u, n, i, d, E, k) {
      if (!o.isBuffer(u)) throw new TypeError('"buffer" argument must be a Buffer instance');
      if (n > E || n < k) throw new RangeError('"value" argument is out of bounds');
      if (i + d > u.length) throw new RangeError("Index out of range");
    }
    o.prototype.writeUintLE = o.prototype.writeUIntLE = function(n, i, d, E) {
      if (n = +n, i = i >>> 0, d = d >>> 0, !E) {
        const be = Math.pow(2, 8 * d) - 1;
        J(this, n, i, d, be, 0);
      }
      let k = 1, W = 0;
      for (this[i] = n & 255; ++W < d && (k *= 256); )
        this[i + W] = n / k & 255;
      return i + d;
    }, o.prototype.writeUintBE = o.prototype.writeUIntBE = function(n, i, d, E) {
      if (n = +n, i = i >>> 0, d = d >>> 0, !E) {
        const be = Math.pow(2, 8 * d) - 1;
        J(this, n, i, d, be, 0);
      }
      let k = d - 1, W = 1;
      for (this[i + k] = n & 255; --k >= 0 && (W *= 256); )
        this[i + k] = n / W & 255;
      return i + d;
    }, o.prototype.writeUint8 = o.prototype.writeUInt8 = function(n, i, d) {
      return n = +n, i = i >>> 0, d || J(this, n, i, 1, 255, 0), this[i] = n & 255, i + 1;
    }, o.prototype.writeUint16LE = o.prototype.writeUInt16LE = function(n, i, d) {
      return n = +n, i = i >>> 0, d || J(this, n, i, 2, 65535, 0), this[i] = n & 255, this[i + 1] = n >>> 8, i + 2;
    }, o.prototype.writeUint16BE = o.prototype.writeUInt16BE = function(n, i, d) {
      return n = +n, i = i >>> 0, d || J(this, n, i, 2, 65535, 0), this[i] = n >>> 8, this[i + 1] = n & 255, i + 2;
    }, o.prototype.writeUint32LE = o.prototype.writeUInt32LE = function(n, i, d) {
      return n = +n, i = i >>> 0, d || J(this, n, i, 4, 4294967295, 0), this[i + 3] = n >>> 24, this[i + 2] = n >>> 16, this[i + 1] = n >>> 8, this[i] = n & 255, i + 4;
    }, o.prototype.writeUint32BE = o.prototype.writeUInt32BE = function(n, i, d) {
      return n = +n, i = i >>> 0, d || J(this, n, i, 4, 4294967295, 0), this[i] = n >>> 24, this[i + 1] = n >>> 16, this[i + 2] = n >>> 8, this[i + 3] = n & 255, i + 4;
    };
    function U(u, n, i, d, E) {
      de(n, d, E, u, i, 7);
      let k = Number(n & BigInt(4294967295));
      u[i++] = k, k = k >> 8, u[i++] = k, k = k >> 8, u[i++] = k, k = k >> 8, u[i++] = k;
      let W = Number(n >> BigInt(32) & BigInt(4294967295));
      return u[i++] = W, W = W >> 8, u[i++] = W, W = W >> 8, u[i++] = W, W = W >> 8, u[i++] = W, i;
    }
    function oe(u, n, i, d, E) {
      de(n, d, E, u, i, 7);
      let k = Number(n & BigInt(4294967295));
      u[i + 7] = k, k = k >> 8, u[i + 6] = k, k = k >> 8, u[i + 5] = k, k = k >> 8, u[i + 4] = k;
      let W = Number(n >> BigInt(32) & BigInt(4294967295));
      return u[i + 3] = W, W = W >> 8, u[i + 2] = W, W = W >> 8, u[i + 1] = W, W = W >> 8, u[i] = W, i + 8;
    }
    o.prototype.writeBigUInt64LE = we(function(n, i = 0) {
      return U(this, n, i, BigInt(0), BigInt("0xffffffffffffffff"));
    }), o.prototype.writeBigUInt64BE = we(function(n, i = 0) {
      return oe(this, n, i, BigInt(0), BigInt("0xffffffffffffffff"));
    }), o.prototype.writeIntLE = function(n, i, d, E) {
      if (n = +n, i = i >>> 0, !E) {
        const Ie = Math.pow(2, 8 * d - 1);
        J(this, n, i, d, Ie - 1, -Ie);
      }
      let k = 0, W = 1, be = 0;
      for (this[i] = n & 255; ++k < d && (W *= 256); )
        n < 0 && be === 0 && this[i + k - 1] !== 0 && (be = 1), this[i + k] = (n / W >> 0) - be & 255;
      return i + d;
    }, o.prototype.writeIntBE = function(n, i, d, E) {
      if (n = +n, i = i >>> 0, !E) {
        const Ie = Math.pow(2, 8 * d - 1);
        J(this, n, i, d, Ie - 1, -Ie);
      }
      let k = d - 1, W = 1, be = 0;
      for (this[i + k] = n & 255; --k >= 0 && (W *= 256); )
        n < 0 && be === 0 && this[i + k + 1] !== 0 && (be = 1), this[i + k] = (n / W >> 0) - be & 255;
      return i + d;
    }, o.prototype.writeInt8 = function(n, i, d) {
      return n = +n, i = i >>> 0, d || J(this, n, i, 1, 127, -128), n < 0 && (n = 255 + n + 1), this[i] = n & 255, i + 1;
    }, o.prototype.writeInt16LE = function(n, i, d) {
      return n = +n, i = i >>> 0, d || J(this, n, i, 2, 32767, -32768), this[i] = n & 255, this[i + 1] = n >>> 8, i + 2;
    }, o.prototype.writeInt16BE = function(n, i, d) {
      return n = +n, i = i >>> 0, d || J(this, n, i, 2, 32767, -32768), this[i] = n >>> 8, this[i + 1] = n & 255, i + 2;
    }, o.prototype.writeInt32LE = function(n, i, d) {
      return n = +n, i = i >>> 0, d || J(this, n, i, 4, 2147483647, -2147483648), this[i] = n & 255, this[i + 1] = n >>> 8, this[i + 2] = n >>> 16, this[i + 3] = n >>> 24, i + 4;
    }, o.prototype.writeInt32BE = function(n, i, d) {
      return n = +n, i = i >>> 0, d || J(this, n, i, 4, 2147483647, -2147483648), n < 0 && (n = 4294967295 + n + 1), this[i] = n >>> 24, this[i + 1] = n >>> 16, this[i + 2] = n >>> 8, this[i + 3] = n & 255, i + 4;
    }, o.prototype.writeBigInt64LE = we(function(n, i = 0) {
      return U(this, n, i, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
    }), o.prototype.writeBigInt64BE = we(function(n, i = 0) {
      return oe(this, n, i, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
    });
    function ce(u, n, i, d, E, k) {
      if (i + d > u.length) throw new RangeError("Index out of range");
      if (i < 0) throw new RangeError("Index out of range");
    }
    function ge(u, n, i, d, E) {
      return n = +n, i = i >>> 0, E || ce(u, n, i, 4), t.write(u, n, i, d, 23, 4), i + 4;
    }
    o.prototype.writeFloatLE = function(n, i, d) {
      return ge(this, n, i, !0, d);
    }, o.prototype.writeFloatBE = function(n, i, d) {
      return ge(this, n, i, !1, d);
    };
    function pe(u, n, i, d, E) {
      return n = +n, i = i >>> 0, E || ce(u, n, i, 8), t.write(u, n, i, d, 52, 8), i + 8;
    }
    o.prototype.writeDoubleLE = function(n, i, d) {
      return pe(this, n, i, !0, d);
    }, o.prototype.writeDoubleBE = function(n, i, d) {
      return pe(this, n, i, !1, d);
    }, o.prototype.copy = function(n, i, d, E) {
      if (!o.isBuffer(n)) throw new TypeError("argument should be a Buffer");
      if (d || (d = 0), !E && E !== 0 && (E = this.length), i >= n.length && (i = n.length), i || (i = 0), E > 0 && E < d && (E = d), E === d || n.length === 0 || this.length === 0) return 0;
      if (i < 0)
        throw new RangeError("targetStart out of bounds");
      if (d < 0 || d >= this.length) throw new RangeError("Index out of range");
      if (E < 0) throw new RangeError("sourceEnd out of bounds");
      E > this.length && (E = this.length), n.length - i < E - d && (E = n.length - i + d);
      const k = E - d;
      return this === n && typeof Uint8Array.prototype.copyWithin == "function" ? this.copyWithin(i, d, E) : Uint8Array.prototype.set.call(
        n,
        this.subarray(d, E),
        i
      ), k;
    }, o.prototype.fill = function(n, i, d, E) {
      if (typeof n == "string") {
        if (typeof i == "string" ? (E = i, i = 0, d = this.length) : typeof d == "string" && (E = d, d = this.length), E !== void 0 && typeof E != "string")
          throw new TypeError("encoding must be a string");
        if (typeof E == "string" && !o.isEncoding(E))
          throw new TypeError("Unknown encoding: " + E);
        if (n.length === 1) {
          const W = n.charCodeAt(0);
          (E === "utf8" && W < 128 || E === "latin1") && (n = W);
        }
      } else typeof n == "number" ? n = n & 255 : typeof n == "boolean" && (n = Number(n));
      if (i < 0 || this.length < i || this.length < d)
        throw new RangeError("Out of range index");
      if (d <= i)
        return this;
      i = i >>> 0, d = d === void 0 ? this.length : d >>> 0, n || (n = 0);
      let k;
      if (typeof n == "number")
        for (k = i; k < d; ++k)
          this[k] = n;
      else {
        const W = o.isBuffer(n) ? n : o.from(n, E), be = W.length;
        if (be === 0)
          throw new TypeError('The value "' + n + '" is invalid for argument "value"');
        for (k = 0; k < d - i; ++k)
          this[k + i] = W[k % be];
      }
      return this;
    };
    const D = {};
    function H(u, n, i) {
      D[u] = class extends i {
        constructor() {
          super(), Object.defineProperty(this, "message", {
            value: n.apply(this, arguments),
            writable: !0,
            configurable: !0
          }), this.name = `${this.name} [${u}]`, this.stack, delete this.name;
        }
        get code() {
          return u;
        }
        set code(E) {
          Object.defineProperty(this, "code", {
            configurable: !0,
            enumerable: !0,
            value: E,
            writable: !0
          });
        }
        toString() {
          return `${this.name} [${u}]: ${this.message}`;
        }
      };
    }
    H(
      "ERR_BUFFER_OUT_OF_BOUNDS",
      function(u) {
        return u ? `${u} is outside of buffer bounds` : "Attempt to access memory outside buffer bounds";
      },
      RangeError
    ), H(
      "ERR_INVALID_ARG_TYPE",
      function(u, n) {
        return `The "${u}" argument must be of type number. Received type ${typeof n}`;
      },
      TypeError
    ), H(
      "ERR_OUT_OF_RANGE",
      function(u, n, i) {
        let d = `The value of "${u}" is out of range.`, E = i;
        return Number.isInteger(i) && Math.abs(i) > 2 ** 32 ? E = ie(String(i)) : typeof i == "bigint" && (E = String(i), (i > BigInt(2) ** BigInt(32) || i < -(BigInt(2) ** BigInt(32))) && (E = ie(E)), E += "n"), d += ` It must be ${n}. Received ${E}`, d;
      },
      RangeError
    );
    function ie(u) {
      let n = "", i = u.length;
      const d = u[0] === "-" ? 1 : 0;
      for (; i >= d + 4; i -= 3)
        n = `_${u.slice(i - 3, i)}${n}`;
      return `${u.slice(0, i)}${n}`;
    }
    function he(u, n, i) {
      I(n, "offset"), (u[n] === void 0 || u[n + i] === void 0) && N(n, u.length - (i + 1));
    }
    function de(u, n, i, d, E, k) {
      if (u > i || u < n) {
        const W = typeof n == "bigint" ? "n" : "";
        let be;
        throw n === 0 || n === BigInt(0) ? be = `>= 0${W} and < 2${W} ** ${(k + 1) * 8}${W}` : be = `>= -(2${W} ** ${(k + 1) * 8 - 1}${W}) and < 2 ** ${(k + 1) * 8 - 1}${W}`, new D.ERR_OUT_OF_RANGE("value", be, u);
      }
      he(d, E, k);
    }
    function I(u, n) {
      if (typeof u != "number")
        throw new D.ERR_INVALID_ARG_TYPE(n, "number", u);
    }
    function N(u, n, i) {
      throw Math.floor(u) !== u ? (I(u, i), new D.ERR_OUT_OF_RANGE("offset", "an integer", u)) : n < 0 ? new D.ERR_BUFFER_OUT_OF_BOUNDS() : new D.ERR_OUT_OF_RANGE(
        "offset",
        `>= 0 and <= ${n}`,
        u
      );
    }
    const C = /[^+/0-9A-Za-z-_]/g;
    function ee(u) {
      if (u = u.split("=")[0], u = u.trim().replace(C, ""), u.length < 2) return "";
      for (; u.length % 4 !== 0; )
        u = u + "=";
      return u;
    }
    function X(u, n) {
      n = n || 1 / 0;
      let i;
      const d = u.length;
      let E = null;
      const k = [];
      for (let W = 0; W < d; ++W) {
        if (i = u.charCodeAt(W), i > 55295 && i < 57344) {
          if (!E) {
            if (i > 56319) {
              (n -= 3) > -1 && k.push(239, 191, 189);
              continue;
            } else if (W + 1 === d) {
              (n -= 3) > -1 && k.push(239, 191, 189);
              continue;
            }
            E = i;
            continue;
          }
          if (i < 56320) {
            (n -= 3) > -1 && k.push(239, 191, 189), E = i;
            continue;
          }
          i = (E - 55296 << 10 | i - 56320) + 65536;
        } else E && (n -= 3) > -1 && k.push(239, 191, 189);
        if (E = null, i < 128) {
          if ((n -= 1) < 0) break;
          k.push(i);
        } else if (i < 2048) {
          if ((n -= 2) < 0) break;
          k.push(
            i >> 6 | 192,
            i & 63 | 128
          );
        } else if (i < 65536) {
          if ((n -= 3) < 0) break;
          k.push(
            i >> 12 | 224,
            i >> 6 & 63 | 128,
            i & 63 | 128
          );
        } else if (i < 1114112) {
          if ((n -= 4) < 0) break;
          k.push(
            i >> 18 | 240,
            i >> 12 & 63 | 128,
            i >> 6 & 63 | 128,
            i & 63 | 128
          );
        } else
          throw new Error("Invalid code point");
      }
      return k;
    }
    function Z(u) {
      const n = [];
      for (let i = 0; i < u.length; ++i)
        n.push(u.charCodeAt(i) & 255);
      return n;
    }
    function A(u, n) {
      let i, d, E;
      const k = [];
      for (let W = 0; W < u.length && !((n -= 2) < 0); ++W)
        i = u.charCodeAt(W), d = i >> 8, E = i % 256, k.push(E), k.push(d);
      return k;
    }
    function Q(u) {
      return e.toByteArray(ee(u));
    }
    function Y(u, n, i, d) {
      let E;
      for (E = 0; E < d && !(E + i >= n.length || E >= u.length); ++E)
        n[E + i] = u[E];
      return E;
    }
    function $(u, n) {
      return u instanceof n || u != null && u.constructor != null && u.constructor.name != null && u.constructor.name === n.name;
    }
    function me(u) {
      return u !== u;
    }
    const Te = (function() {
      const u = "0123456789abcdef", n = new Array(256);
      for (let i = 0; i < 16; ++i) {
        const d = i * 16;
        for (let E = 0; E < 16; ++E)
          n[d + E] = u[i] + u[E];
      }
      return n;
    })();
    function we(u) {
      return typeof BigInt > "u" ? je : u;
    }
    function je() {
      throw new Error("BigInt not supported");
    }
  })(Ct)), Ct;
}
var Vn = $e();
const ot = "http://www.w3.org/1999/02/22-rdf-syntax-ns#", at = "http://www.w3.org/2001/XMLSchema#", yt = "http://www.w3.org/2000/10/swap/", ve = {
  xsd: {
    decimal: `${at}decimal`,
    boolean: `${at}boolean`,
    double: `${at}double`,
    integer: `${at}integer`,
    string: `${at}string`
  },
  rdf: {
    type: `${ot}type`,
    nil: `${ot}nil`,
    first: `${ot}first`,
    rest: `${ot}rest`,
    langString: `${ot}langString`
  },
  owl: {
    sameAs: "http://www.w3.org/2002/07/owl#sameAs"
  },
  r: {
    forSome: `${yt}reify#forSome`,
    forAll: `${yt}reify#forAll`
  },
  log: {
    implies: `${yt}log#implies`,
    isImpliedBy: `${yt}log#isImpliedBy`
  }
}, { xsd: gt } = ve, Kn = /\\u([a-fA-F0-9]{4})|\\U([a-fA-F0-9]{8})|\\([^])/g, Br = {
  "\\": "\\",
  "'": "'",
  '"': '"',
  n: `
`,
  r: "\r",
  t: "	",
  f: "\f",
  b: "\b",
  _: "_",
  "~": "~",
  ".": ".",
  "-": "-",
  "!": "!",
  $: "$",
  "&": "&",
  "(": "(",
  ")": ")",
  "*": "*",
  "+": "+",
  ",": ",",
  ";": ";",
  "=": "=",
  "/": "/",
  "?": "?",
  "#": "#",
  "@": "@",
  "%": "%"
}, Yn = /[\x00-\x20<>\\"\{\}\|\^\`]/, Jn = {
  _iri: !0,
  _unescapedIri: !0,
  _simpleQuotedString: !0,
  _langcode: !0,
  _blank: !0,
  _newline: !0,
  _comment: !0,
  _whitespace: !0,
  _endOfFile: !0
}, Xn = /$0^/;
class Zn {
  constructor(e) {
    if (this._iri = /^<((?:[^ <>{}\\]|\\[uU])+)>[ \t]*/, this._unescapedIri = /^<([^\x00-\x20<>\\"\{\}\|\^\`]*)>[ \t]*/, this._simpleQuotedString = /^"([^"\\\r\n]*)"(?=[^"])/, this._simpleApostropheString = /^'([^'\\\r\n]*)'(?=[^'])/, this._langcode = /^@([a-z]+(?:-[a-z0-9]+)*)(?=[^a-z0-9\-])/i, this._prefix = /^((?:[A-Za-z\xc0-\xd6\xd8-\xf6\xf8-\u02ff\u0370-\u037d\u037f-\u1fff\u200c\u200d\u2070-\u218f\u2c00-\u2fef\u3001-\ud7ff\uf900-\ufdcf\ufdf0-\ufffd]|[\ud800-\udb7f][\udc00-\udfff])(?:\.?[\-0-9A-Z_a-z\xb7\xc0-\xd6\xd8-\xf6\xf8-\u037d\u037f-\u1fff\u200c\u200d\u203f\u2040\u2070-\u218f\u2c00-\u2fef\u3001-\ud7ff\uf900-\ufdcf\ufdf0-\ufffd]|[\ud800-\udb7f][\udc00-\udfff])*)?:(?=[#\s<])/, this._prefixed = /^((?:[A-Za-z\xc0-\xd6\xd8-\xf6\xf8-\u02ff\u0370-\u037d\u037f-\u1fff\u200c\u200d\u2070-\u218f\u2c00-\u2fef\u3001-\ud7ff\uf900-\ufdcf\ufdf0-\ufffd]|[\ud800-\udb7f][\udc00-\udfff])(?:\.?[\-0-9A-Z_a-z\xb7\xc0-\xd6\xd8-\xf6\xf8-\u037d\u037f-\u1fff\u200c\u200d\u203f\u2040\u2070-\u218f\u2c00-\u2fef\u3001-\ud7ff\uf900-\ufdcf\ufdf0-\ufffd]|[\ud800-\udb7f][\udc00-\udfff])*)?:((?:(?:[0-:A-Z_a-z\xc0-\xd6\xd8-\xf6\xf8-\u02ff\u0370-\u037d\u037f-\u1fff\u200c\u200d\u2070-\u218f\u2c00-\u2fef\u3001-\ud7ff\uf900-\ufdcf\ufdf0-\ufffd]|[\ud800-\udb7f][\udc00-\udfff]|%[0-9a-fA-F]{2}|\\[!#-\/;=?\-@_~])(?:(?:[\.\-0-:A-Z_a-z\xb7\xc0-\xd6\xd8-\xf6\xf8-\u037d\u037f-\u1fff\u200c\u200d\u203f\u2040\u2070-\u218f\u2c00-\u2fef\u3001-\ud7ff\uf900-\ufdcf\ufdf0-\ufffd]|[\ud800-\udb7f][\udc00-\udfff]|%[0-9a-fA-F]{2}|\\[!#-\/;=?\-@_~])*(?:[\-0-:A-Z_a-z\xb7\xc0-\xd6\xd8-\xf6\xf8-\u037d\u037f-\u1fff\u200c\u200d\u203f\u2040\u2070-\u218f\u2c00-\u2fef\u3001-\ud7ff\uf900-\ufdcf\ufdf0-\ufffd]|[\ud800-\udb7f][\udc00-\udfff]|%[0-9a-fA-F]{2}|\\[!#-\/;=?\-@_~]))?)?)(?:[ \t]+|(?=\.?[,;!\^\s#()\[\]\{\}"'<>]))/, this._variable = /^\?(?:(?:[A-Z_a-z\xc0-\xd6\xd8-\xf6\xf8-\u02ff\u0370-\u037d\u037f-\u1fff\u200c\u200d\u2070-\u218f\u2c00-\u2fef\u3001-\ud7ff\uf900-\ufdcf\ufdf0-\ufffd]|[\ud800-\udb7f][\udc00-\udfff])(?:[\-0-:A-Z_a-z\xb7\xc0-\xd6\xd8-\xf6\xf8-\u037d\u037f-\u1fff\u200c\u200d\u203f\u2040\u2070-\u218f\u2c00-\u2fef\u3001-\ud7ff\uf900-\ufdcf\ufdf0-\ufffd]|[\ud800-\udb7f][\udc00-\udfff])*)(?=[.,;!\^\s#()\[\]\{\}"'<>])/, this._blank = /^_:((?:[0-9A-Z_a-z\xc0-\xd6\xd8-\xf6\xf8-\u02ff\u0370-\u037d\u037f-\u1fff\u200c\u200d\u2070-\u218f\u2c00-\u2fef\u3001-\ud7ff\uf900-\ufdcf\ufdf0-\ufffd]|[\ud800-\udb7f][\udc00-\udfff])(?:\.?[\-0-9A-Z_a-z\xb7\xc0-\xd6\xd8-\xf6\xf8-\u037d\u037f-\u1fff\u200c\u200d\u203f\u2040\u2070-\u218f\u2c00-\u2fef\u3001-\ud7ff\uf900-\ufdcf\ufdf0-\ufffd]|[\ud800-\udb7f][\udc00-\udfff])*)(?:[ \t]+|(?=\.?[,;:\s#()\[\]\{\}"'<>]))/, this._number = /^[\-+]?(?:(\d+\.\d*|\.?\d+)[eE][\-+]?|\d*(\.)?)\d+(?=\.?[,;:\s#()\[\]\{\}"'<>])/, this._boolean = /^(?:true|false)(?=[.,;\s#()\[\]\{\}"'<>])/, this._keyword = /^@[a-z]+(?=[\s#<:])/i, this._sparqlKeyword = /^(?:PREFIX|BASE|GRAPH)(?=[\s#<])/i, this._shortPredicates = /^a(?=[\s#()\[\]\{\}"'<>])/, this._newline = /^[ \t]*(?:#[^\n\r]*)?(?:\r\n|\n|\r)[ \t]*/, this._comment = /#([^\n\r]*)/, this._whitespace = /^[ \t]+/, this._endOfFile = /^(?:#[^\n\r]*)?$/, e = e || {}, this._isImpliedBy = e.isImpliedBy, this._lineMode = !!e.lineMode) {
      this._n3Mode = !1;
      for (const t in this)
        !(t in Jn) && this[t] instanceof RegExp && (this[t] = Xn);
    } else
      this._n3Mode = e.n3 !== !1;
    this.comments = !!e.comments, this._literalClosingPos = 0;
  }
  // ## Private methods
  // ### `_tokenizeToEnd` tokenizes as for as possible, emitting tokens through the callback
  _tokenizeToEnd(e, t) {
    let r = this._input, s = r.length;
    for (; ; ) {
      let o, h;
      for (; o = this._newline.exec(r); )
        this.comments && (h = this._comment.exec(o[0])) && a("comment", h[1], "", this._line, o[0].length), r = r.substr(o[0].length, r.length), s = r.length, this._line++;
      if (!o && (o = this._whitespace.exec(r)) && (r = r.substr(o[0].length, r.length)), this._endOfFile.test(r))
        return t && (this.comments && (h = this._comment.exec(r)) && a("comment", h[1], "", this._line, r.length), r = null, a("eof", "", "", this._line, 0)), this._input = r;
      const p = this._line, w = r[0];
      let S = "", P = "", j = "", T = null, v = 0, y = !1;
      switch (w) {
        case "^":
          if (r.length < 3)
            break;
          if (r[1] === "^") {
            if (this._previousMarker = "^^", r = r.substr(2), r[0] !== "<") {
              y = !0;
              break;
            }
          } else {
            this._n3Mode && (v = 1, S = "^");
            break;
          }
        // Fall through in case the type is an IRI
        case "<":
          if (T = this._unescapedIri.exec(r))
            S = "IRI", P = T[1];
          else if (T = this._iri.exec(r)) {
            if (P = this._unescape(T[1]), P === null || Yn.test(P))
              return f(this);
            S = "IRI";
          } else r.length > 1 && r[1] === "<" ? (S = "<<", v = 2) : this._n3Mode && r.length > 1 && r[1] === "=" && (v = 2, this._isImpliedBy ? (S = "abbreviation", P = "<") : (S = "inverse", P = ">"));
          break;
        case ">":
          r.length > 1 && r[1] === ">" && (S = ">>", v = 2);
          break;
        case "_":
          ((T = this._blank.exec(r)) || t && (T = this._blank.exec(`${r} `))) && (S = "blank", j = "_", P = T[1]);
          break;
        case '"':
          if (T = this._simpleQuotedString.exec(r))
            P = T[1];
          else if ({ value: P, matchLength: v } = this._parseLiteral(r), P === null)
            return f(this);
          (T !== null || v !== 0) && (S = "literal", this._literalClosingPos = 0);
          break;
        case "'":
          if (!this._lineMode) {
            if (T = this._simpleApostropheString.exec(r))
              P = T[1];
            else if ({ value: P, matchLength: v } = this._parseLiteral(r), P === null)
              return f(this);
            (T !== null || v !== 0) && (S = "literal", this._literalClosingPos = 0);
          }
          break;
        case "?":
          this._n3Mode && (T = this._variable.exec(r)) && (S = "var", P = T[0]);
          break;
        case "@":
          this._previousMarker === "literal" && (T = this._langcode.exec(r)) ? (S = "langcode", P = T[1]) : (T = this._keyword.exec(r)) && (S = T[0]);
          break;
        case ".":
          if (r.length === 1 ? t : r[1] < "0" || r[1] > "9") {
            S = ".", v = 1;
            break;
          }
        // Fall through to numerical case (could be a decimal dot)
        case "0":
        case "1":
        case "2":
        case "3":
        case "4":
        case "5":
        case "6":
        case "7":
        case "8":
        case "9":
        case "+":
        case "-":
          (T = this._number.exec(r) || t && (T = this._number.exec(`${r} `))) && (S = "literal", P = T[0], j = typeof T[1] == "string" ? gt.double : typeof T[2] == "string" ? gt.decimal : gt.integer);
          break;
        case "B":
        case "b":
        case "p":
        case "P":
        case "G":
        case "g":
          (T = this._sparqlKeyword.exec(r)) ? S = T[0].toUpperCase() : y = !0;
          break;
        case "f":
        case "t":
          (T = this._boolean.exec(r)) ? (S = "literal", P = T[0], j = gt.boolean) : y = !0;
          break;
        case "a":
          (T = this._shortPredicates.exec(r)) ? (S = "abbreviation", P = "a") : y = !0;
          break;
        case "=":
          this._n3Mode && r.length > 1 && (S = "abbreviation", r[1] !== ">" ? (v = 1, P = "=") : (v = 2, P = ">"));
          break;
        case "!":
          if (!this._n3Mode)
            break;
        case ",":
        case ";":
        case "[":
        case "]":
        case "(":
        case ")":
        case "}":
          this._lineMode || (v = 1, S = w);
          break;
        case "{":
          !this._lineMode && r.length >= 2 && (r[1] === "|" ? (S = "{|", v = 2) : (S = w, v = 1));
          break;
        case "|":
          r.length >= 2 && r[1] === "}" && (S = "|}", v = 2);
          break;
        default:
          y = !0;
      }
      if (y && ((this._previousMarker === "@prefix" || this._previousMarker === "PREFIX") && (T = this._prefix.exec(r)) ? (S = "prefix", P = T[1] || "") : ((T = this._prefixed.exec(r)) || t && (T = this._prefixed.exec(`${r} `))) && (S = "prefixed", j = T[1] || "", P = this._unescape(T[2]))), this._previousMarker === "^^")
        switch (S) {
          case "prefixed":
            S = "type";
            break;
          case "IRI":
            S = "typeIRI";
            break;
          default:
            S = "";
        }
      if (!S)
        return t || !/^'''|^"""/.test(r) && /\n|\r/.test(r) ? f(this) : this._input = r;
      const b = v || T[0].length, x = a(S, P, j, p, b);
      this.previousToken = x, this._previousMarker = S, r = r.substr(b, r.length);
    }
    function a(o, h, p, w, S) {
      const P = r ? s - r.length : s, j = P + S, T = { type: o, value: h, prefix: p, line: w, start: P, end: j };
      return e(null, T), T;
    }
    function f(o) {
      e(o._syntaxError(/^\S*/.exec(r)[0]));
    }
  }
  // ### `_unescape` replaces N3 escape codes by their corresponding characters
  _unescape(e) {
    let t = !1;
    const r = e.replace(Kn, (s, a, f, o) => {
      if (typeof a == "string")
        return String.fromCharCode(Number.parseInt(a, 16));
      if (typeof f == "string") {
        let h = Number.parseInt(f, 16);
        return h <= 65535 ? String.fromCharCode(Number.parseInt(f, 16)) : String.fromCharCode(55296 + ((h -= 65536) >> 10), 56320 + (h & 1023));
      }
      return o in Br ? Br[o] : (t = !0, "");
    });
    return t ? null : r;
  }
  // ### `_parseLiteral` parses a literal into an unescaped value
  _parseLiteral(e) {
    if (e.length >= 3) {
      const t = e.match(/^(?:"""|"|'''|'|)/)[0], r = t.length;
      let s = Math.max(this._literalClosingPos, r);
      for (; (s = e.indexOf(t, s)) > 0; ) {
        let a = 0;
        for (; e[s - a - 1] === "\\"; )
          a++;
        if (a % 2 === 0) {
          const f = e.substring(r, s), o = f.split(/\r\n|\r|\n/).length - 1, h = s + r;
          if (r === 1 && o !== 0 || r === 3 && this._lineMode)
            break;
          return this._line += o, { value: this._unescape(f), matchLength: h };
        }
        s++;
      }
      this._literalClosingPos = e.length - r + 1;
    }
    return { value: "", matchLength: 0 };
  }
  // ### `_syntaxError` creates a syntax error for the given issue
  _syntaxError(e) {
    this._input = null;
    const t = new Error(`Unexpected "${e}" on line ${this._line}.`);
    return t.context = {
      token: void 0,
      line: this._line,
      previousToken: this.previousToken
    }, t;
  }
  // ### Strips off any starting UTF BOM mark.
  _readStartingBom(e) {
    return e.startsWith("\uFEFF") ? e.substr(1) : e;
  }
  // ## Public methods
  // ### `tokenize` starts the transformation of an N3 document into an array of tokens.
  // The input can be a string or a stream.
  tokenize(e, t) {
    if (this._line = 1, typeof e == "string")
      if (this._input = this._readStartingBom(e), typeof t == "function")
        queueMicrotask(() => this._tokenizeToEnd(t, !0));
      else {
        const r = [];
        let s;
        if (this._tokenizeToEnd((a, f) => a ? s = a : r.push(f), !0), s) throw s;
        return r;
      }
    else
      this._pendingBuffer = null, typeof e.setEncoding == "function" && e.setEncoding("utf8"), e.on("data", (r) => {
        this._input !== null && r.length !== 0 && (this._pendingBuffer && (r = Vn.Buffer.concat([this._pendingBuffer, r]), this._pendingBuffer = null), r[r.length - 1] & 128 ? this._pendingBuffer = r : (typeof this._input > "u" ? this._input = this._readStartingBom(typeof r == "string" ? r : r.toString()) : this._input += r, this._tokenizeToEnd(t, !1)));
      }), e.on("end", () => {
        typeof this._input == "string" && this._tokenizeToEnd(t, !0);
      }), e.on("error", t);
  }
}
const { rdf: ei, xsd: Ke } = ve;
let rt, ti = 0;
const Ye = {
  namedNode: mn,
  blankNode: xn,
  variable: Sn,
  literal: En,
  defaultGraph: si,
  quad: pr,
  triple: pr,
  fromTerm: dt,
  fromQuad: In
};
class Oe {
  constructor(e) {
    this.id = e;
  }
  // ### The value of this term
  get value() {
    return this.id;
  }
  // ### Returns whether this object represents the same term as the other
  equals(e) {
    return e instanceof Oe ? this.id === e.id : !!e && this.termType === e.termType && this.value === e.value;
  }
  // ### Implement hashCode for Immutable.js, since we implement `equals`
  // https://immutable-js.com/docs/v4.0.0/ValueObject/#hashCode()
  hashCode() {
    return 0;
  }
  // ### Returns a plain object representation of this term
  toJSON() {
    return {
      termType: this.termType,
      value: this.value
    };
  }
}
class gn extends Oe {
  // ### The term type of this term
  get termType() {
    return "NamedNode";
  }
}
class tt extends Oe {
  // ### The term type of this term
  get termType() {
    return "Literal";
  }
  // ### The text value of this literal
  get value() {
    return this.id.substring(1, this.id.lastIndexOf('"'));
  }
  // ### The language of this literal
  get language() {
    const e = this.id;
    let t = e.lastIndexOf('"') + 1;
    return t < e.length && e[t++] === "@" ? e.substr(t).toLowerCase() : "";
  }
  // ### The datatype IRI of this literal
  get datatype() {
    return new gn(this.datatypeString);
  }
  // ### The datatype string of this literal
  get datatypeString() {
    const e = this.id, t = e.lastIndexOf('"') + 1, r = t < e.length ? e[t] : "";
    return r === "^" ? e.substr(t + 2) : (
      // If "@" follows, return rdf:langString; xsd:string otherwise
      r !== "@" ? Ke.string : ei.langString
    );
  }
  // ### Returns whether this object represents the same term as the other
  equals(e) {
    return e instanceof tt ? this.id === e.id : !!e && !!e.datatype && this.termType === e.termType && this.value === e.value && this.language === e.language && this.datatype.value === e.datatype.value;
  }
  toJSON() {
    return {
      termType: this.termType,
      value: this.value,
      language: this.language,
      datatype: { termType: "NamedNode", value: this.datatypeString }
    };
  }
}
class ri extends Oe {
  constructor(e) {
    super(`_:${e}`);
  }
  // ### The term type of this term
  get termType() {
    return "BlankNode";
  }
  // ### The name of this blank node
  get value() {
    return this.id.substr(2);
  }
}
class ni extends Oe {
  constructor(e) {
    super(`?${e}`);
  }
  // ### The term type of this term
  get termType() {
    return "Variable";
  }
  // ### The name of this variable
  get value() {
    return this.id.substr(1);
  }
}
class ii extends Oe {
  constructor() {
    return super(""), rt || this;
  }
  // ### The term type of this term
  get termType() {
    return "DefaultGraph";
  }
  // ### Returns whether this object represents the same term as the other
  equals(e) {
    return this === e || !!e && this.termType === e.termType;
  }
}
rt = new ii();
function ct(l, e, t) {
  if (e = e || Ye, !l)
    return e.defaultGraph();
  switch (l[0]) {
    case "?":
      return e.variable(l.substr(1));
    case "_":
      return e.blankNode(l.substr(2));
    case '"':
      if (e === Ye)
        return new tt(l);
      if (l[l.length - 1] === '"')
        return e.literal(l.substr(1, l.length - 2));
      const r = l.lastIndexOf('"', l.length - 1);
      return e.literal(
        l.substr(1, r - 1),
        l[r + 1] === "@" ? l.substr(r + 2) : e.namedNode(l.substr(r + 3))
      );
    case "[":
      l = JSON.parse(l);
      break;
    default:
      if (!t || !Array.isArray(l))
        return e.namedNode(l);
  }
  return e.quad(
    ct(l[0], e, !0),
    ct(l[1], e, !0),
    ct(l[2], e, !0),
    l[3] && ct(l[3], e, !0)
  );
}
function Ze(l, e) {
  if (typeof l == "string")
    return l;
  if (l instanceof Oe && l.termType !== "Quad")
    return l.id;
  if (!l)
    return rt.id;
  switch (l.termType) {
    case "NamedNode":
      return l.value;
    case "BlankNode":
      return `_:${l.value}`;
    case "Variable":
      return `?${l.value}`;
    case "DefaultGraph":
      return "";
    case "Literal":
      return `"${l.value}"${l.language ? `@${l.language}` : l.datatype && l.datatype.value !== Ke.string ? `^^${l.datatype.value}` : ""}`;
    case "Quad":
      const t = [
        Ze(l.subject, !0),
        Ze(l.predicate, !0),
        Ze(l.object, !0)
      ];
      return l.graph && l.graph.termType !== "DefaultGraph" && t.push(Ze(l.graph, !0)), e ? t : JSON.stringify(t);
    default:
      throw new Error(`Unexpected termType: ${l.termType}`);
  }
}
class wn extends Oe {
  constructor(e, t, r, s) {
    super(""), this._subject = e, this._predicate = t, this._object = r, this._graph = s || rt;
  }
  // ### The term type of this term
  get termType() {
    return "Quad";
  }
  get subject() {
    return this._subject;
  }
  get predicate() {
    return this._predicate;
  }
  get object() {
    return this._object;
  }
  get graph() {
    return this._graph;
  }
  // ### Returns a plain object representation of this quad
  toJSON() {
    return {
      termType: this.termType,
      subject: this._subject.toJSON(),
      predicate: this._predicate.toJSON(),
      object: this._object.toJSON(),
      graph: this._graph.toJSON()
    };
  }
  // ### Returns whether this object represents the same quad as the other
  equals(e) {
    return !!e && this._subject.equals(e.subject) && this._predicate.equals(e.predicate) && this._object.equals(e.object) && this._graph.equals(e.graph);
  }
}
function mn(l) {
  return new gn(l);
}
function xn(l) {
  return new ri(l || `n3-${ti++}`);
}
function En(l, e) {
  if (typeof e == "string")
    return new tt(`"${l}"@${e.toLowerCase()}`);
  let t = e ? e.value : "";
  return t === "" && (typeof l == "boolean" ? t = Ke.boolean : typeof l == "number" && (Number.isFinite(l) ? t = Number.isInteger(l) ? Ke.integer : Ke.double : (t = Ke.double, Number.isNaN(l) || (l = l > 0 ? "INF" : "-INF")))), t === "" || t === Ke.string ? new tt(`"${l}"`) : new tt(`"${l}"^^${t}`);
}
function Sn(l) {
  return new ni(l);
}
function si() {
  return rt;
}
function pr(l, e, t, r) {
  return new wn(l, e, t, r);
}
function dt(l) {
  if (l instanceof Oe)
    return l;
  switch (l.termType) {
    case "NamedNode":
      return mn(l.value);
    case "BlankNode":
      return xn(l.value);
    case "Variable":
      return Sn(l.value);
    case "DefaultGraph":
      return rt;
    case "Literal":
      return En(l.value, l.language || l.datatype);
    case "Quad":
      return In(l);
    default:
      throw new Error(`Unexpected termType: ${l.termType}`);
  }
}
function In(l) {
  if (l instanceof wn)
    return l;
  if (l.termType !== "Quad")
    throw new Error(`Unexpected termType: ${l.termType}`);
  return pr(dt(l.subject), dt(l.predicate), dt(l.object), dt(l.graph));
}
let jr = 0;
class Rn {
  constructor(e) {
    this._contextStack = [], this._graph = null, e = e || {}, this._setBase(e.baseIRI), e.factory && An(this, e.factory);
    const t = typeof e.format == "string" ? e.format.match(/\w*$/)[0].toLowerCase() : "", r = /turtle/.test(t), s = /trig/.test(t), a = /triple/.test(t), f = /quad/.test(t), o = this._n3Mode = /n3/.test(t), h = a || f;
    (this._supportsNamedGraphs = !(r || o)) || (this._readPredicateOrNamedGraph = this._readPredicate), this._supportsQuads = !(r || s || a || o), this._isImpliedBy = e.isImpliedBy, this._supportsRDFStar = t === "" || /star|\*$/.test(t), h && (this._resolveRelativeIRI = (p) => null), this._blankNodePrefix = typeof e.blankNodePrefix != "string" ? "" : e.blankNodePrefix.replace(/^(?!_:)/, "_:"), this._lexer = e.lexer || new Zn({ lineMode: h, n3: o, isImpliedBy: this._isImpliedBy }), this._explicitQuantifiers = !!e.explicitQuantifiers;
  }
  // ## Static class methods
  // ### `_resetBlankNodePrefix` restarts blank node prefix identification
  static _resetBlankNodePrefix() {
    jr = 0;
  }
  // ## Private methods
  // ### `_setBase` sets the base IRI to resolve relative IRIs
  _setBase(e) {
    if (!e)
      this._base = "", this._basePath = "";
    else {
      const t = e.indexOf("#");
      t >= 0 && (e = e.substr(0, t)), this._base = e, this._basePath = e.indexOf("/") < 0 ? e : e.replace(/[^\/?]*(?:\?.*)?$/, ""), e = e.match(/^(?:([a-z][a-z0-9+.-]*:))?(?:\/\/[^\/]*)?/i), this._baseRoot = e[0], this._baseScheme = e[1];
    }
  }
  // ### `_saveContext` stores the current parsing context
  // when entering a new scope (list, blank node, formula)
  _saveContext(e, t, r, s, a) {
    const f = this._n3Mode;
    this._contextStack.push({
      type: e,
      subject: r,
      predicate: s,
      object: a,
      graph: t,
      inverse: f ? this._inversePredicate : !1,
      blankPrefix: f ? this._prefixes._ : "",
      quantified: f ? this._quantified : null
    }), f && (this._inversePredicate = !1, this._prefixes._ = this._graph ? `${this._graph.value}.` : ".", this._quantified = Object.create(this._quantified));
  }
  // ### `_restoreContext` restores the parent context
  // when leaving a scope (list, blank node, formula)
  _restoreContext(e, t) {
    const r = this._contextStack.pop();
    if (!r || r.type !== e)
      return this._error(`Unexpected ${t.type}`, t);
    this._subject = r.subject, this._predicate = r.predicate, this._object = r.object, this._graph = r.graph, this._n3Mode && (this._inversePredicate = r.inverse, this._prefixes._ = r.blankPrefix, this._quantified = r.quantified);
  }
  // ### `_readInTopContext` reads a token when in the top context
  _readInTopContext(e) {
    switch (e.type) {
      // If an EOF token arrives in the top context, signal that we're done
      case "eof":
        return this._graph !== null ? this._error("Unclosed graph", e) : (delete this._prefixes._, this._callback(null, null, this._prefixes));
      // It could be a prefix declaration
      case "PREFIX":
        this._sparqlStyle = !0;
      case "@prefix":
        return this._readPrefix;
      // It could be a base declaration
      case "BASE":
        this._sparqlStyle = !0;
      case "@base":
        return this._readBaseIRI;
      // It could be a graph
      case "{":
        if (this._supportsNamedGraphs)
          return this._graph = "", this._subject = null, this._readSubject;
      case "GRAPH":
        if (this._supportsNamedGraphs)
          return this._readNamedGraphLabel;
      // Otherwise, the next token must be a subject
      default:
        return this._readSubject(e);
    }
  }
  // ### `_readEntity` reads an IRI, prefixed name, blank node, or variable
  _readEntity(e, t) {
    let r;
    switch (e.type) {
      // Read a relative or absolute IRI
      case "IRI":
      case "typeIRI":
        const s = this._resolveIRI(e.value);
        if (s === null)
          return this._error("Invalid IRI", e);
        r = this._factory.namedNode(s);
        break;
      // Read a prefixed name
      case "type":
      case "prefixed":
        const a = this._prefixes[e.prefix];
        if (a === void 0)
          return this._error(`Undefined prefix "${e.prefix}:"`, e);
        r = this._factory.namedNode(a + e.value);
        break;
      // Read a blank node
      case "blank":
        r = this._factory.blankNode(this._prefixes[e.prefix] + e.value);
        break;
      // Read a variable
      case "var":
        r = this._factory.variable(e.value.substr(1));
        break;
      // Everything else is not an entity
      default:
        return this._error(`Expected entity but got ${e.type}`, e);
    }
    return !t && this._n3Mode && r.id in this._quantified && (r = this._quantified[r.id]), r;
  }
  // ### `_readSubject` reads a quad's subject
  _readSubject(e) {
    switch (this._predicate = null, e.type) {
      case "[":
        return this._saveContext(
          "blank",
          this._graph,
          this._subject = this._factory.blankNode(),
          null,
          null
        ), this._readBlankNodeHead;
      case "(":
        return this._saveContext("list", this._graph, this.RDF_NIL, null, null), this._subject = null, this._readListItem;
      case "{":
        return this._n3Mode ? (this._saveContext(
          "formula",
          this._graph,
          this._graph = this._factory.blankNode(),
          null,
          null
        ), this._readSubject) : this._error("Unexpected graph", e);
      case "}":
        return this._readPunctuation(e);
      case "@forSome":
        return this._n3Mode ? (this._subject = null, this._predicate = this.N3_FORSOME, this._quantifier = "blankNode", this._readQuantifierList) : this._error('Unexpected "@forSome"', e);
      case "@forAll":
        return this._n3Mode ? (this._subject = null, this._predicate = this.N3_FORALL, this._quantifier = "variable", this._readQuantifierList) : this._error('Unexpected "@forAll"', e);
      case "literal":
        if (!this._n3Mode)
          return this._error("Unexpected literal", e);
        if (e.prefix.length === 0)
          return this._literalValue = e.value, this._completeSubjectLiteral;
        this._subject = this._factory.literal(e.value, this._factory.namedNode(e.prefix));
        break;
      case "<<":
        return this._supportsRDFStar ? (this._saveContext("<<", this._graph, null, null, null), this._graph = null, this._readSubject) : this._error("Unexpected RDF-star syntax", e);
      default:
        if ((this._subject = this._readEntity(e)) === void 0)
          return;
        if (this._n3Mode)
          return this._getPathReader(this._readPredicateOrNamedGraph);
    }
    return this._readPredicateOrNamedGraph;
  }
  // ### `_readPredicate` reads a quad's predicate
  _readPredicate(e) {
    const t = e.type;
    switch (t) {
      case "inverse":
        this._inversePredicate = !0;
      case "abbreviation":
        this._predicate = this.ABBREVIATIONS[e.value];
        break;
      case ".":
      case "]":
      case "}":
        return this._predicate === null ? this._error(`Unexpected ${t}`, e) : (this._subject = null, t === "]" ? this._readBlankNodeTail(e) : this._readPunctuation(e));
      case ";":
        return this._predicate !== null ? this._readPredicate : this._error("Expected predicate but got ;", e);
      case "[":
        if (this._n3Mode)
          return this._saveContext(
            "blank",
            this._graph,
            this._subject,
            this._subject = this._factory.blankNode(),
            null
          ), this._readBlankNodeHead;
      case "blank":
        if (!this._n3Mode)
          return this._error("Disallowed blank node as predicate", e);
      default:
        if ((this._predicate = this._readEntity(e)) === void 0)
          return;
    }
    return this._readObject;
  }
  // ### `_readObject` reads a quad's object
  _readObject(e) {
    switch (e.type) {
      case "literal":
        if (e.prefix.length === 0)
          return this._literalValue = e.value, this._readDataTypeOrLang;
        this._object = this._factory.literal(e.value, this._factory.namedNode(e.prefix));
        break;
      case "[":
        return this._saveContext(
          "blank",
          this._graph,
          this._subject,
          this._predicate,
          this._subject = this._factory.blankNode()
        ), this._readBlankNodeHead;
      case "(":
        return this._saveContext("list", this._graph, this._subject, this._predicate, this.RDF_NIL), this._subject = null, this._readListItem;
      case "{":
        return this._n3Mode ? (this._saveContext(
          "formula",
          this._graph,
          this._subject,
          this._predicate,
          this._graph = this._factory.blankNode()
        ), this._readSubject) : this._error("Unexpected graph", e);
      case "<<":
        return this._supportsRDFStar ? (this._saveContext("<<", this._graph, this._subject, this._predicate, null), this._graph = null, this._readSubject) : this._error("Unexpected RDF-star syntax", e);
      default:
        if ((this._object = this._readEntity(e)) === void 0)
          return;
        if (this._n3Mode)
          return this._getPathReader(this._getContextEndReader());
    }
    return this._getContextEndReader();
  }
  // ### `_readPredicateOrNamedGraph` reads a quad's predicate, or a named graph
  _readPredicateOrNamedGraph(e) {
    return e.type === "{" ? this._readGraph(e) : this._readPredicate(e);
  }
  // ### `_readGraph` reads a graph
  _readGraph(e) {
    return e.type !== "{" ? this._error(`Expected graph but got ${e.type}`, e) : (this._graph = this._subject, this._subject = null, this._readSubject);
  }
  // ### `_readBlankNodeHead` reads the head of a blank node
  _readBlankNodeHead(e) {
    return e.type === "]" ? (this._subject = null, this._readBlankNodeTail(e)) : (this._predicate = null, this._readPredicate(e));
  }
  // ### `_readBlankNodeTail` reads the end of a blank node
  _readBlankNodeTail(e) {
    if (e.type !== "]")
      return this._readBlankNodePunctuation(e);
    this._subject !== null && this._emit(this._subject, this._predicate, this._object, this._graph);
    const t = this._predicate === null;
    return this._restoreContext("blank", e), this._object !== null ? this._getContextEndReader() : this._predicate !== null ? this._readObject : t ? this._readPredicateOrNamedGraph : this._readPredicateAfterBlank;
  }
  // ### `_readPredicateAfterBlank` reads a predicate after an anonymous blank node
  _readPredicateAfterBlank(e) {
    switch (e.type) {
      case ".":
      case "}":
        return this._subject = null, this._readPunctuation(e);
      default:
        return this._readPredicate(e);
    }
  }
  // ### `_readListItem` reads items from a list
  _readListItem(e) {
    let t = null, r = null, s = this._readListItem;
    const a = this._subject, f = this._contextStack, o = f[f.length - 1];
    switch (e.type) {
      case "[":
        this._saveContext(
          "blank",
          this._graph,
          r = this._factory.blankNode(),
          this.RDF_FIRST,
          this._subject = t = this._factory.blankNode()
        ), s = this._readBlankNodeHead;
        break;
      case "(":
        this._saveContext(
          "list",
          this._graph,
          r = this._factory.blankNode(),
          this.RDF_FIRST,
          this.RDF_NIL
        ), this._subject = null;
        break;
      case ")":
        if (this._restoreContext("list", e), f.length !== 0 && f[f.length - 1].type === "list" && this._emit(this._subject, this._predicate, this._object, this._graph), this._predicate === null) {
          if (s = this._readPredicate, this._subject === this.RDF_NIL)
            return s;
        } else if (s = this._getContextEndReader(), this._object === this.RDF_NIL)
          return s;
        r = this.RDF_NIL;
        break;
      case "literal":
        e.prefix.length === 0 ? (this._literalValue = e.value, s = this._readListItemDataTypeOrLang) : (t = this._factory.literal(e.value, this._factory.namedNode(e.prefix)), s = this._getContextEndReader());
        break;
      case "{":
        return this._n3Mode ? (this._saveContext(
          "formula",
          this._graph,
          this._subject,
          this._predicate,
          this._graph = this._factory.blankNode()
        ), this._readSubject) : this._error("Unexpected graph", e);
      default:
        if ((t = this._readEntity(e)) === void 0)
          return;
    }
    if (r === null && (this._subject = r = this._factory.blankNode()), a === null ? o.predicate === null ? o.subject = r : o.object = r : this._emit(a, this.RDF_REST, r, this._graph), t !== null) {
      if (this._n3Mode && (e.type === "IRI" || e.type === "prefixed"))
        return this._saveContext("item", this._graph, r, this.RDF_FIRST, t), this._subject = t, this._predicate = null, this._getPathReader(this._readListItem);
      this._emit(r, this.RDF_FIRST, t, this._graph);
    }
    return s;
  }
  // ### `_readDataTypeOrLang` reads an _optional_ datatype or language
  _readDataTypeOrLang(e) {
    return this._completeObjectLiteral(e, !1);
  }
  // ### `_readListItemDataTypeOrLang` reads an _optional_ datatype or language in a list
  _readListItemDataTypeOrLang(e) {
    return this._completeObjectLiteral(e, !0);
  }
  // ### `_completeLiteral` completes a literal with an optional datatype or language
  _completeLiteral(e) {
    let t = this._factory.literal(this._literalValue);
    switch (e.type) {
      // Create a datatyped literal
      case "type":
      case "typeIRI":
        const r = this._readEntity(e);
        if (r === void 0) return;
        t = this._factory.literal(this._literalValue, r), e = null;
        break;
      // Create a language-tagged string
      case "langcode":
        t = this._factory.literal(this._literalValue, e.value), e = null;
        break;
    }
    return { token: e, literal: t };
  }
  // Completes a literal in subject position
  _completeSubjectLiteral(e) {
    return this._subject = this._completeLiteral(e).literal, this._readPredicateOrNamedGraph;
  }
  // Completes a literal in object position
  _completeObjectLiteral(e, t) {
    const r = this._completeLiteral(e);
    if (r)
      return this._object = r.literal, t && this._emit(this._subject, this.RDF_FIRST, this._object, this._graph), r.token === null ? this._getContextEndReader() : (this._readCallback = this._getContextEndReader(), this._readCallback(r.token));
  }
  // ### `_readFormulaTail` reads the end of a formula
  _readFormulaTail(e) {
    return e.type !== "}" ? this._readPunctuation(e) : (this._subject !== null && this._emit(this._subject, this._predicate, this._object, this._graph), this._restoreContext("formula", e), this._object === null ? this._readPredicate : this._getContextEndReader());
  }
  // ### `_readPunctuation` reads punctuation between quads or quad parts
  _readPunctuation(e) {
    let t, r = this._graph;
    const s = this._subject, a = this._inversePredicate;
    switch (e.type) {
      // A closing brace ends a graph
      case "}":
        if (this._graph === null)
          return this._error("Unexpected graph closing", e);
        if (this._n3Mode)
          return this._readFormulaTail(e);
        this._graph = null;
      // A dot just ends the statement, without sharing anything with the next
      case ".":
        this._subject = null, t = this._contextStack.length ? this._readSubject : this._readInTopContext, a && (this._inversePredicate = !1);
        break;
      // Semicolon means the subject is shared; predicate and object are different
      case ";":
        t = this._readPredicate;
        break;
      // Comma means both the subject and predicate are shared; the object is different
      case ",":
        t = this._readObject;
        break;
      // {| means that the current triple is annotated with predicate-object pairs.
      case "{|":
        if (!this._supportsRDFStar)
          return this._error("Unexpected RDF-star syntax", e);
        const f = this._predicate, o = this._object;
        this._subject = this._factory.quad(s, f, o, this.DEFAULTGRAPH), t = this._readPredicate;
        break;
      // |} means that the current quoted triple in annotation syntax is finalized.
      case "|}":
        if (this._subject.termType !== "Quad")
          return this._error("Unexpected asserted triple closing", e);
        this._subject = null, t = this._readPunctuation;
        break;
      default:
        if (this._supportsQuads && this._graph === null && (r = this._readEntity(e)) !== void 0) {
          t = this._readQuadPunctuation;
          break;
        }
        return this._error(`Expected punctuation to follow "${this._object.id}"`, e);
    }
    if (s !== null) {
      const f = this._predicate, o = this._object;
      a ? this._emit(o, f, s, r) : this._emit(s, f, o, r);
    }
    return t;
  }
  // ### `_readBlankNodePunctuation` reads punctuation in a blank node
  _readBlankNodePunctuation(e) {
    let t;
    switch (e.type) {
      // Semicolon means the subject is shared; predicate and object are different
      case ";":
        t = this._readPredicate;
        break;
      // Comma means both the subject and predicate are shared; the object is different
      case ",":
        t = this._readObject;
        break;
      default:
        return this._error(`Expected punctuation to follow "${this._object.id}"`, e);
    }
    return this._emit(this._subject, this._predicate, this._object, this._graph), t;
  }
  // ### `_readQuadPunctuation` reads punctuation after a quad
  _readQuadPunctuation(e) {
    return e.type !== "." ? this._error("Expected dot to follow quad", e) : this._readInTopContext;
  }
  // ### `_readPrefix` reads the prefix of a prefix declaration
  _readPrefix(e) {
    return e.type !== "prefix" ? this._error("Expected prefix to follow @prefix", e) : (this._prefix = e.value, this._readPrefixIRI);
  }
  // ### `_readPrefixIRI` reads the IRI of a prefix declaration
  _readPrefixIRI(e) {
    if (e.type !== "IRI")
      return this._error(`Expected IRI to follow prefix "${this._prefix}:"`, e);
    const t = this._readEntity(e);
    return this._prefixes[this._prefix] = t.value, this._prefixCallback(this._prefix, t), this._readDeclarationPunctuation;
  }
  // ### `_readBaseIRI` reads the IRI of a base declaration
  _readBaseIRI(e) {
    const t = e.type === "IRI" && this._resolveIRI(e.value);
    return t ? (this._setBase(t), this._readDeclarationPunctuation) : this._error("Expected valid IRI to follow base declaration", e);
  }
  // ### `_readNamedGraphLabel` reads the label of a named graph
  _readNamedGraphLabel(e) {
    switch (e.type) {
      case "IRI":
      case "blank":
      case "prefixed":
        return this._readSubject(e), this._readGraph;
      case "[":
        return this._readNamedGraphBlankLabel;
      default:
        return this._error("Invalid graph label", e);
    }
  }
  // ### `_readNamedGraphLabel` reads a blank node label of a named graph
  _readNamedGraphBlankLabel(e) {
    return e.type !== "]" ? this._error("Invalid graph label", e) : (this._subject = this._factory.blankNode(), this._readGraph);
  }
  // ### `_readDeclarationPunctuation` reads the punctuation of a declaration
  _readDeclarationPunctuation(e) {
    return this._sparqlStyle ? (this._sparqlStyle = !1, this._readInTopContext(e)) : e.type !== "." ? this._error("Expected declaration to end with a dot", e) : this._readInTopContext;
  }
  // Reads a list of quantified symbols from a @forSome or @forAll statement
  _readQuantifierList(e) {
    let t;
    switch (e.type) {
      case "IRI":
      case "prefixed":
        if ((t = this._readEntity(e, !0)) !== void 0)
          break;
      default:
        return this._error(`Unexpected ${e.type}`, e);
    }
    return this._explicitQuantifiers ? (this._subject === null ? this._emit(
      this._graph || this.DEFAULTGRAPH,
      this._predicate,
      this._subject = this._factory.blankNode(),
      this.QUANTIFIERS_GRAPH
    ) : this._emit(
      this._subject,
      this.RDF_REST,
      this._subject = this._factory.blankNode(),
      this.QUANTIFIERS_GRAPH
    ), this._emit(this._subject, this.RDF_FIRST, t, this.QUANTIFIERS_GRAPH)) : this._quantified[t.id] = this._factory[this._quantifier](this._factory.blankNode().value), this._readQuantifierPunctuation;
  }
  // Reads punctuation from a @forSome or @forAll statement
  _readQuantifierPunctuation(e) {
    return e.type === "," ? this._readQuantifierList : (this._explicitQuantifiers && (this._emit(this._subject, this.RDF_REST, this.RDF_NIL, this.QUANTIFIERS_GRAPH), this._subject = null), this._readCallback = this._getContextEndReader(), this._readCallback(e));
  }
  // ### `_getPathReader` reads a potential path and then resumes with the given function
  _getPathReader(e) {
    return this._afterPath = e, this._readPath;
  }
  // ### `_readPath` reads a potential path
  _readPath(e) {
    switch (e.type) {
      // Forward path
      case "!":
        return this._readForwardPath;
      // Backward path
      case "^":
        return this._readBackwardPath;
      // Not a path; resume reading where we left off
      default:
        const t = this._contextStack, r = t.length && t[t.length - 1];
        if (r && r.type === "item") {
          const s = this._subject;
          this._restoreContext("item", e), this._emit(this._subject, this.RDF_FIRST, s, this._graph);
        }
        return this._afterPath(e);
    }
  }
  // ### `_readForwardPath` reads a '!' path
  _readForwardPath(e) {
    let t, r;
    const s = this._factory.blankNode();
    if ((r = this._readEntity(e)) !== void 0)
      return this._predicate === null ? (t = this._subject, this._subject = s) : (t = this._object, this._object = s), this._emit(t, r, s, this._graph), this._readPath;
  }
  // ### `_readBackwardPath` reads a '^' path
  _readBackwardPath(e) {
    const t = this._factory.blankNode();
    let r, s;
    if ((r = this._readEntity(e)) !== void 0)
      return this._predicate === null ? (s = this._subject, this._subject = t) : (s = this._object, this._object = t), this._emit(t, r, s, this._graph), this._readPath;
  }
  // ### `_readRDFStarTailOrGraph` reads the graph of a nested RDF-star quad or the end of a nested RDF-star triple
  _readRDFStarTailOrGraph(e) {
    return e.type !== ">>" ? this._supportsQuads && this._graph === null && (this._graph = this._readEntity(e)) !== void 0 ? this._readRDFStarTail : this._error(`Expected >> to follow "${this._object.id}"`, e) : this._readRDFStarTail(e);
  }
  // ### `_readRDFStarTail` reads the end of a nested RDF-star triple
  _readRDFStarTail(e) {
    if (e.type !== ">>")
      return this._error(`Expected >> but got ${e.type}`, e);
    const t = this._factory.quad(
      this._subject,
      this._predicate,
      this._object,
      this._graph || this.DEFAULTGRAPH
    );
    return this._restoreContext("<<", e), this._subject === null ? (this._subject = t, this._readPredicate) : (this._object = t, this._getContextEndReader());
  }
  // ### `_getContextEndReader` gets the next reader function at the end of a context
  _getContextEndReader() {
    const e = this._contextStack;
    if (!e.length)
      return this._readPunctuation;
    switch (e[e.length - 1].type) {
      case "blank":
        return this._readBlankNodeTail;
      case "list":
        return this._readListItem;
      case "formula":
        return this._readFormulaTail;
      case "<<":
        return this._readRDFStarTailOrGraph;
    }
  }
  // ### `_emit` sends a quad through the callback
  _emit(e, t, r, s) {
    this._callback(null, this._factory.quad(e, t, r, s || this.DEFAULTGRAPH));
  }
  // ### `_error` emits an error message through the callback
  _error(e, t) {
    const r = new Error(`${e} on line ${t.line}.`);
    r.context = {
      token: t,
      line: t.line,
      previousToken: this._lexer.previousToken
    }, this._callback(r), this._callback = wt;
  }
  // ### `_resolveIRI` resolves an IRI against the base path
  _resolveIRI(e) {
    return /^[a-z][a-z0-9+.-]*:/i.test(e) ? e : this._resolveRelativeIRI(e);
  }
  // ### `_resolveRelativeIRI` resolves an IRI against the base path,
  // assuming that a base path has been set and that the IRI is indeed relative
  _resolveRelativeIRI(e) {
    if (!e.length)
      return this._base;
    switch (e[0]) {
      // Resolve relative fragment IRIs against the base IRI
      case "#":
        return this._base + e;
      // Resolve relative query string IRIs by replacing the query string
      case "?":
        return this._base.replace(/(?:\?.*)?$/, e);
      // Resolve root-relative IRIs at the root of the base IRI
      case "/":
        return (e[1] === "/" ? this._baseScheme : this._baseRoot) + this._removeDotSegments(e);
      // Resolve all other IRIs at the base IRI's path
      default:
        return /^[^/:]*:/.test(e) ? null : this._removeDotSegments(this._basePath + e);
    }
  }
  // ### `_removeDotSegments` resolves './' and '../' path segments in an IRI as per RFC3986
  _removeDotSegments(e) {
    if (!/(^|\/)\.\.?($|[/#?])/.test(e))
      return e;
    const t = e.length;
    let r = "", s = -1, a = -1, f = 0, o = "/";
    for (; s < t; ) {
      switch (o) {
        // The path starts with the first slash after the authority
        case ":":
          if (a < 0 && e[++s] === "/" && e[++s] === "/")
            for (; (a = s + 1) < t && e[a] !== "/"; )
              s = a;
          break;
        // Don't modify a query string or fragment
        case "?":
        case "#":
          s = t;
          break;
        // Handle '/.' or '/..' path segments
        case "/":
          if (e[s + 1] === ".")
            switch (o = e[++s + 1], o) {
              // Remove a '/.' segment
              case "/":
                r += e.substring(f, s - 1), f = s + 1;
                break;
              // Remove a trailing '/.' segment
              case void 0:
              case "?":
              case "#":
                return r + e.substring(f, s) + e.substr(s + 1);
              // Remove a '/..' segment
              case ".":
                if (o = e[++s + 1], o === void 0 || o === "/" || o === "?" || o === "#") {
                  if (r += e.substring(f, s - 2), (f = r.lastIndexOf("/")) >= a && (r = r.substr(0, f)), o !== "/")
                    return `${r}/${e.substr(s + 1)}`;
                  f = s + 1;
                }
            }
      }
      o = e[++s];
    }
    return r + e.substring(f);
  }
  // ## Public methods
  // ### `parse` parses the N3 input and emits each parsed quad through the onQuad callback.
  parse(e, t, r) {
    let s, a, f;
    if (t && (t.onQuad || t.onPrefix || t.onComment) ? (s = t.onQuad, a = t.onPrefix, f = t.onComment) : (s = t, a = r), this._readCallback = this._readInTopContext, this._sparqlStyle = !1, this._prefixes = /* @__PURE__ */ Object.create(null), this._prefixes._ = this._blankNodePrefix ? this._blankNodePrefix.substr(2) : `b${jr++}_`, this._prefixCallback = a || wt, this._inversePredicate = !1, this._quantified = /* @__PURE__ */ Object.create(null), !s) {
      const h = [];
      let p;
      if (this._callback = (w, S) => {
        w ? p = w : S && h.push(S);
      }, this._lexer.tokenize(e).every((w) => this._readCallback = this._readCallback(w)), p) throw p;
      return h;
    }
    let o = (h, p) => {
      h !== null ? (this._callback(h), this._callback = wt) : this._readCallback && (this._readCallback = this._readCallback(p));
    };
    f && (this._lexer.comments = !0, o = (h, p) => {
      h !== null ? (this._callback(h), this._callback = wt) : this._readCallback && (p.type === "comment" ? f(p.value) : this._readCallback = this._readCallback(p));
    }), this._callback = s, this._lexer.tokenize(e, o);
  }
}
function wt() {
}
function An(l, e) {
  l._factory = e, l.DEFAULTGRAPH = e.defaultGraph(), l.RDF_FIRST = e.namedNode(ve.rdf.first), l.RDF_REST = e.namedNode(ve.rdf.rest), l.RDF_NIL = e.namedNode(ve.rdf.nil), l.N3_FORALL = e.namedNode(ve.r.forAll), l.N3_FORSOME = e.namedNode(ve.r.forSome), l.ABBREVIATIONS = {
    a: e.namedNode(ve.rdf.type),
    "=": e.namedNode(ve.owl.sameAs),
    ">": e.namedNode(ve.log.implies),
    "<": e.namedNode(ve.log.isImpliedBy)
  }, l.QUANTIFIERS_GRAPH = e.namedNode("urn:n3:quantifiers");
}
An(Rn.prototype, Ye);
function _r(l) {
  return !!l && l.termType === "DefaultGraph";
}
function Rt(l) {
  return l.replace(/[\]\/\(\)\*\+\?\.\\\$]/g, "\\$&");
}
const oi = /^:?[^:?#]*(?:[?#]|$)|^file:|^[^:]*:\/*[^?#]+?\/(?:\.\.?(?:\/|$)|\/)/i, ai = /^(?:(?:[^/?#]{3,}|\.?[^/?#.]\.?)(?:\/[^/?#]{3,}|\.?[^/?#.]\.?)*\/?)?(?:[?#]|$)/, Lr = "./", li = "../", Mt = "?", Pr = "#";
class br {
  constructor(e) {
    this.base = e, this._baseLength = 0, this._baseMatcher = null, this._pathReplacements = new Array(e.length + 1);
  }
  static supports(e) {
    return !oi.test(e);
  }
  _getBaseMatcher() {
    if (this._baseMatcher)
      return this._baseMatcher;
    if (!br.supports(this.base))
      return this._baseMatcher = /.^/;
    const e = /^[^:]*:\/*/.exec(this.base)[0], t = ["^", Rt(e)], r = [], s = [], a = /[^/?#]*([/?#])/y;
    let f, o = 0, h = 0, p = a.lastIndex = e.length;
    for (; !o && !h && (f = a.exec(this.base)); )
      f[1] === Pr ? h = a.lastIndex - 1 : (t.push(Rt(f[0]), "(?:"), r.push(")?"), f[1] !== Mt ? s.push(p = a.lastIndex) : (o = p = a.lastIndex, h = this.base.indexOf(Pr, o), this._pathReplacements[o] = Mt));
    for (let w = 0; w < s.length; w++)
      this._pathReplacements[s[w]] = li.repeat(s.length - w - 1);
    return this._pathReplacements[s[s.length - 1]] = Lr, this._baseLength = h > 0 ? h : this.base.length, t.push(
      Rt(this.base.substring(p, this._baseLength)),
      o ? "(?:#|$)" : "(?:[?#]|$)"
    ), this._baseMatcher = new RegExp([...t, ...r].join(""));
  }
  toRelative(e) {
    const t = this._getBaseMatcher().exec(e);
    if (!t)
      return e;
    const r = t[0].length;
    if (r === this._baseLength && r === e.length)
      return "";
    const s = this._pathReplacements[r];
    if (s) {
      const a = e.substring(r);
      return s !== Mt && !ai.test(a) ? e : s === Lr && /^[^?#]/.test(a) ? a : s + a;
    }
    return e.substring(r - 1);
  }
}
const lt = Ye.defaultGraph(), { rdf: ui, xsd: Xe } = ve, Fr = /["\\\t\n\r\b\f\u0000-\u0019\ud800-\udbff]/, kr = /["\\\t\n\r\b\f\u0000-\u0019]|[\ud800-\udbff][\udc00-\udfff]/g, fi = {
  "\\": "\\\\",
  '"': '\\"',
  "	": "\\t",
  "\n": "\\n",
  "\r": "\\r",
  "\b": "\\b",
  "\f": "\\f"
};
class ut extends Oe {
  // Pretty-printed nodes are not equal to any other node
  // (e.g., [] does not equal [])
  equals(e) {
    return e === this;
  }
}
class vn {
  constructor(e, t) {
    if (this._prefixRegex = /$0^/, e && typeof e.write != "function" && (t = e, e = null), t = t || {}, this._lists = t.lists, e)
      this._outputStream = e, this._endStream = t.end === void 0 ? !0 : !!t.end;
    else {
      let r = "";
      this._outputStream = {
        write(s, a, f) {
          r += s, f && f();
        },
        end: (s) => {
          s && s(null, r);
        }
      }, this._endStream = !0;
    }
    this._subject = null, /triple|quad/i.test(t.format) ? (this._lineMode = !0, this._writeQuad = this._writeQuadLine) : (this._lineMode = !1, this._graph = lt, this._prefixIRIs = /* @__PURE__ */ Object.create(null), t.prefixes && this.addPrefixes(t.prefixes), t.baseIRI && (this._baseIri = new br(t.baseIRI)));
  }
  // ## Private methods
  // ### Whether the current graph is the default graph
  get _inDefaultGraph() {
    return lt.equals(this._graph);
  }
  // ### `_write` writes the argument to the output stream
  _write(e, t) {
    this._outputStream.write(e, "utf8", t);
  }
  // ### `_writeQuad` writes the quad to the output stream
  _writeQuad(e, t, r, s, a) {
    try {
      s.equals(this._graph) || (this._write((this._subject === null ? "" : this._inDefaultGraph ? `.
` : `
}
`) + (lt.equals(s) ? "" : `${this._encodeIriOrBlank(s)} {
`)), this._graph = s, this._subject = null), e.equals(this._subject) ? t.equals(this._predicate) ? this._write(`, ${this._encodeObject(r)}`, a) : this._write(`;
    ${this._encodePredicate(this._predicate = t)} ${this._encodeObject(r)}`, a) : this._write(`${(this._subject === null ? "" : `.
`) + this._encodeSubject(this._subject = e)} ${this._encodePredicate(this._predicate = t)} ${this._encodeObject(r)}`, a);
    } catch (f) {
      a && a(f);
    }
  }
  // ### `_writeQuadLine` writes the quad to the output stream as a single line
  _writeQuadLine(e, t, r, s, a) {
    delete this._prefixMatch, this._write(this.quadToString(e, t, r, s), a);
  }
  // ### `quadToString` serializes a quad as a string
  quadToString(e, t, r, s) {
    return `${this._encodeSubject(e)} ${this._encodeIriOrBlank(t)} ${this._encodeObject(r)}${s && s.value ? ` ${this._encodeIriOrBlank(s)} .
` : ` .
`}`;
  }
  // ### `quadsToString` serializes an array of quads as a string
  quadsToString(e) {
    let t = "";
    for (const r of e)
      t += this.quadToString(r.subject, r.predicate, r.object, r.graph);
    return t;
  }
  // ### `_encodeSubject` represents a subject
  _encodeSubject(e) {
    return e.termType === "Quad" ? this._encodeQuad(e) : this._encodeIriOrBlank(e);
  }
  // ### `_encodeIriOrBlank` represents an IRI or blank node
  _encodeIriOrBlank(e) {
    if (e.termType !== "NamedNode")
      return this._lists && e.value in this._lists && (e = this.list(this._lists[e.value])), "id" in e ? e.id : `_:${e.value}`;
    let t = e.value;
    this._baseIri && (t = this._baseIri.toRelative(t)), Fr.test(t) && (t = t.replace(kr, Or));
    const r = this._prefixRegex.exec(t);
    return r ? r[1] ? this._prefixIRIs[r[1]] + r[2] : t : `<${t}>`;
  }
  // ### `_encodeLiteral` represents a literal
  _encodeLiteral(e) {
    let t = e.value;
    if (Fr.test(t) && (t = t.replace(kr, Or)), e.language)
      return `"${t}"@${e.language}`;
    if (this._lineMode) {
      if (e.datatype.value === Xe.string)
        return `"${t}"`;
    } else
      switch (e.datatype.value) {
        case Xe.string:
          return `"${t}"`;
        case Xe.boolean:
          if (t === "true" || t === "false")
            return t;
          break;
        case Xe.integer:
          if (/^[+-]?\d+$/.test(t))
            return t;
          break;
        case Xe.decimal:
          if (/^[+-]?\d*\.\d+$/.test(t))
            return t;
          break;
        case Xe.double:
          if (/^[+-]?(?:\d+\.\d*|\.?\d+)[eE][+-]?\d+$/.test(t))
            return t;
          break;
      }
    return `"${t}"^^${this._encodeIriOrBlank(e.datatype)}`;
  }
  // ### `_encodePredicate` represents a predicate
  _encodePredicate(e) {
    return e.value === ui.type ? "a" : this._encodeIriOrBlank(e);
  }
  // ### `_encodeObject` represents an object
  _encodeObject(e) {
    switch (e.termType) {
      case "Quad":
        return this._encodeQuad(e);
      case "Literal":
        return this._encodeLiteral(e);
      default:
        return this._encodeIriOrBlank(e);
    }
  }
  // ### `_encodeQuad` encodes an RDF-star quad
  _encodeQuad({ subject: e, predicate: t, object: r, graph: s }) {
    return `<<${this._encodeSubject(e)} ${this._encodePredicate(t)} ${this._encodeObject(r)}${_r(s) ? "" : ` ${this._encodeIriOrBlank(s)}`}>>`;
  }
  // ### `_blockedWrite` replaces `_write` after the writer has been closed
  _blockedWrite() {
    throw new Error("Cannot write because the writer has been closed.");
  }
  // ### `addQuad` adds the quad to the output stream
  addQuad(e, t, r, s, a) {
    r === void 0 ? this._writeQuad(e.subject, e.predicate, e.object, e.graph, t) : typeof s == "function" ? this._writeQuad(e, t, r, lt, s) : this._writeQuad(e, t, r, s || lt, a);
  }
  // ### `addQuads` adds the quads to the output stream
  addQuads(e) {
    for (let t = 0; t < e.length; t++)
      this.addQuad(e[t]);
  }
  // ### `addPrefix` adds the prefix to the output stream
  addPrefix(e, t, r) {
    const s = {};
    s[e] = t, this.addPrefixes(s, r);
  }
  // ### `addPrefixes` adds the prefixes to the output stream
  addPrefixes(e, t) {
    if (!this._prefixIRIs)
      return t && t();
    let r = !1;
    for (let s in e) {
      let a = e[s];
      typeof a != "string" && (a = a.value), r = !0, this._subject !== null && (this._write(this._inDefaultGraph ? `.
` : `
}
`), this._subject = null, this._graph = ""), this._prefixIRIs[a] = s += ":", this._write(`@prefix ${s} <${a}>.
`);
    }
    if (r) {
      let s = "", a = "";
      for (const f in this._prefixIRIs)
        s += s ? `|${f}` : f, a += (a ? "|" : "") + this._prefixIRIs[f];
      s = Rt(s), this._prefixRegex = new RegExp(`^(?:${a})[^/]*$|^(${s})([_a-zA-Z0-9][\\-_a-zA-Z0-9]*)$`);
    }
    this._write(r ? `
` : "", t);
  }
  // ### `blank` creates a blank node with the given content
  blank(e, t) {
    let r = e, s, a;
    switch (e === void 0 ? r = [] : e.termType ? r = [{ predicate: e, object: t }] : "length" in e || (r = [e]), a = r.length) {
      // Generate an empty blank node
      case 0:
        return new ut("[]");
      // Generate a non-nested one-triple blank node
      case 1:
        if (s = r[0], !(s.object instanceof ut))
          return new ut(`[ ${this._encodePredicate(s.predicate)} ${this._encodeObject(s.object)} ]`);
      // Generate a multi-triple or nested blank node
      default:
        let f = "[";
        for (let o = 0; o < a; o++)
          s = r[o], s.predicate.equals(e) ? f += `, ${this._encodeObject(s.object)}` : (f += `${(o ? `;
  ` : `
  `) + this._encodePredicate(s.predicate)} ${this._encodeObject(s.object)}`, e = s.predicate);
        return new ut(`${f}
]`);
    }
  }
  // ### `list` creates a list node with the given content
  list(e) {
    const t = e && e.length || 0, r = new Array(t);
    for (let s = 0; s < t; s++)
      r[s] = this._encodeObject(e[s]);
    return new ut(`(${r.join(" ")})`);
  }
  // ### `end` signals the end of the output stream
  end(e) {
    this._subject !== null && (this._write(this._inDefaultGraph ? `.
` : `
}
`), this._subject = null), this._write = this._blockedWrite;
    let t = e && ((r, s) => {
      t = null, e(r, s);
    });
    if (this._endStream)
      try {
        return this._outputStream.end(t);
      } catch {
      }
    t && t();
  }
}
function Or(l) {
  let e = fi[l];
  return e === void 0 && (l.length === 1 ? (e = l.charCodeAt(0).toString(16), e = "\\u0000".substr(0, 6 - e.length) + e) : (e = ((l.charCodeAt(0) - 55296) * 1024 + l.charCodeAt(1) + 9216).toString(16), e = "\\U00000000".substr(0, 10 - e.length) + e)), e;
}
var Dt = { exports: {} }, $t = { exports: {} }, Ut, Cr;
function Ae() {
  if (Cr) return Ut;
  Cr = 1;
  class l extends Error {
    constructor(t) {
      if (!Array.isArray(t))
        throw new TypeError(`Expected input to be an Array, got ${typeof t}`);
      let r = "";
      for (let s = 0; s < t.length; s++)
        r += `    ${t[s].stack}
`;
      super(r), this.name = "AggregateError", this.errors = t;
    }
  }
  return Ut = {
    AggregateError: l,
    ArrayIsArray(e) {
      return Array.isArray(e);
    },
    ArrayPrototypeIncludes(e, t) {
      return e.includes(t);
    },
    ArrayPrototypeIndexOf(e, t) {
      return e.indexOf(t);
    },
    ArrayPrototypeJoin(e, t) {
      return e.join(t);
    },
    ArrayPrototypeMap(e, t) {
      return e.map(t);
    },
    ArrayPrototypePop(e, t) {
      return e.pop(t);
    },
    ArrayPrototypePush(e, t) {
      return e.push(t);
    },
    ArrayPrototypeSlice(e, t, r) {
      return e.slice(t, r);
    },
    Error,
    FunctionPrototypeCall(e, t, ...r) {
      return e.call(t, ...r);
    },
    FunctionPrototypeSymbolHasInstance(e, t) {
      return Function.prototype[Symbol.hasInstance].call(e, t);
    },
    MathFloor: Math.floor,
    Number,
    NumberIsInteger: Number.isInteger,
    NumberIsNaN: Number.isNaN,
    NumberMAX_SAFE_INTEGER: Number.MAX_SAFE_INTEGER,
    NumberMIN_SAFE_INTEGER: Number.MIN_SAFE_INTEGER,
    NumberParseInt: Number.parseInt,
    ObjectDefineProperties(e, t) {
      return Object.defineProperties(e, t);
    },
    ObjectDefineProperty(e, t, r) {
      return Object.defineProperty(e, t, r);
    },
    ObjectGetOwnPropertyDescriptor(e, t) {
      return Object.getOwnPropertyDescriptor(e, t);
    },
    ObjectKeys(e) {
      return Object.keys(e);
    },
    ObjectSetPrototypeOf(e, t) {
      return Object.setPrototypeOf(e, t);
    },
    Promise,
    PromisePrototypeCatch(e, t) {
      return e.catch(t);
    },
    PromisePrototypeThen(e, t, r) {
      return e.then(t, r);
    },
    PromiseReject(e) {
      return Promise.reject(e);
    },
    PromiseResolve(e) {
      return Promise.resolve(e);
    },
    ReflectApply: Reflect.apply,
    RegExpPrototypeTest(e, t) {
      return e.test(t);
    },
    SafeSet: Set,
    String,
    StringPrototypeSlice(e, t, r) {
      return e.slice(t, r);
    },
    StringPrototypeToLowerCase(e) {
      return e.toLowerCase();
    },
    StringPrototypeToUpperCase(e) {
      return e.toUpperCase();
    },
    StringPrototypeTrim(e) {
      return e.trim();
    },
    Symbol,
    SymbolFor: Symbol.for,
    SymbolAsyncIterator: Symbol.asyncIterator,
    SymbolHasInstance: Symbol.hasInstance,
    SymbolIterator: Symbol.iterator,
    SymbolDispose: Symbol.dispose || Symbol("Symbol.dispose"),
    SymbolAsyncDispose: Symbol.asyncDispose || Symbol("Symbol.asyncDispose"),
    TypedArrayPrototypeSet(e, t, r) {
      return e.set(t, r);
    },
    Boolean,
    Uint8Array
  }, Ut;
}
var qt = { exports: {} }, Wt, Mr;
function Tn() {
  return Mr || (Mr = 1, Wt = {
    format(l, ...e) {
      return l.replace(/%([sdifj])/g, function(...[t, r]) {
        const s = e.shift();
        return r === "f" ? s.toFixed(6) : r === "j" ? JSON.stringify(s) : r === "s" && typeof s == "object" ? `${s.constructor !== Object ? s.constructor.name : ""} {}`.trim() : s.toString();
      });
    },
    inspect(l) {
      switch (typeof l) {
        case "string":
          if (l.includes("'"))
            if (l.includes('"')) {
              if (!l.includes("`") && !l.includes("${"))
                return `\`${l}\``;
            } else return `"${l}"`;
          return `'${l}'`;
        case "number":
          return isNaN(l) ? "NaN" : Object.is(l, -0) ? String(l) : l;
        case "bigint":
          return `${String(l)}n`;
        case "boolean":
        case "undefined":
          return String(l);
        case "object":
          return "{}";
      }
    }
  }), Wt;
}
var Gt, Dr;
function Le() {
  if (Dr) return Gt;
  Dr = 1;
  const { format: l, inspect: e } = Tn(), { AggregateError: t } = Ae(), r = globalThis.AggregateError || t, s = Symbol("kIsNodeError"), a = [
    "string",
    "function",
    "number",
    "object",
    // Accept 'Function' and 'Object' as alternative to the lower cased version.
    "Function",
    "Object",
    "boolean",
    "bigint",
    "symbol"
  ], f = /^([A-Z][a-z0-9]*)+$/, o = "__node_internal_", h = {};
  function p(y, b) {
    if (!y)
      throw new h.ERR_INTERNAL_ASSERTION(b);
  }
  function w(y) {
    let b = "", x = y.length;
    const m = y[0] === "-" ? 1 : 0;
    for (; x >= m + 4; x -= 3)
      b = `_${y.slice(x - 3, x)}${b}`;
    return `${y.slice(0, x)}${b}`;
  }
  function S(y, b, x) {
    if (typeof b == "function")
      return p(
        b.length <= x.length,
        // Default options do not count.
        `Code: ${y}; The provided arguments length (${x.length}) does not match the required ones (${b.length}).`
      ), b(...x);
    const m = (b.match(/%[dfijoOs]/g) || []).length;
    return p(
      m === x.length,
      `Code: ${y}; The provided arguments length (${x.length}) does not match the required ones (${m}).`
    ), x.length === 0 ? b : l(b, ...x);
  }
  function P(y, b, x) {
    x || (x = Error);
    class m extends x {
      constructor(...R) {
        super(S(y, b, R));
      }
      toString() {
        return `${this.name} [${y}]: ${this.message}`;
      }
    }
    Object.defineProperties(m.prototype, {
      name: {
        value: x.name,
        writable: !0,
        enumerable: !1,
        configurable: !0
      },
      toString: {
        value() {
          return `${this.name} [${y}]: ${this.message}`;
        },
        writable: !0,
        enumerable: !1,
        configurable: !0
      }
    }), m.prototype.code = y, m.prototype[s] = !0, h[y] = m;
  }
  function j(y) {
    const b = o + y.name;
    return Object.defineProperty(y, "name", {
      value: b
    }), y;
  }
  function T(y, b) {
    if (y && b && y !== b) {
      if (Array.isArray(b.errors))
        return b.errors.push(y), b;
      const x = new r([b, y], b.message);
      return x.code = b.code, x;
    }
    return y || b;
  }
  class v extends Error {
    constructor(b = "The operation was aborted", x = void 0) {
      if (x !== void 0 && typeof x != "object")
        throw new h.ERR_INVALID_ARG_TYPE("options", "Object", x);
      super(b, x), this.code = "ABORT_ERR", this.name = "AbortError";
    }
  }
  return P("ERR_ASSERTION", "%s", Error), P(
    "ERR_INVALID_ARG_TYPE",
    (y, b, x) => {
      p(typeof y == "string", "'name' must be a string"), Array.isArray(b) || (b = [b]);
      let m = "The ";
      y.endsWith(" argument") ? m += `${y} ` : m += `"${y}" ${y.includes(".") ? "property" : "argument"} `, m += "must be ";
      const B = [], R = [], z = [];
      for (const G of b)
        p(typeof G == "string", "All expected entries have to be of type string"), a.includes(G) ? B.push(G.toLowerCase()) : f.test(G) ? R.push(G) : (p(G !== "object", 'The value "object" should be written as "Object"'), z.push(G));
      if (R.length > 0) {
        const G = B.indexOf("object");
        G !== -1 && (B.splice(B, G, 1), R.push("Object"));
      }
      if (B.length > 0) {
        switch (B.length) {
          case 1:
            m += `of type ${B[0]}`;
            break;
          case 2:
            m += `one of type ${B[0]} or ${B[1]}`;
            break;
          default: {
            const G = B.pop();
            m += `one of type ${B.join(", ")}, or ${G}`;
          }
        }
        (R.length > 0 || z.length > 0) && (m += " or ");
      }
      if (R.length > 0) {
        switch (R.length) {
          case 1:
            m += `an instance of ${R[0]}`;
            break;
          case 2:
            m += `an instance of ${R[0]} or ${R[1]}`;
            break;
          default: {
            const G = R.pop();
            m += `an instance of ${R.join(", ")}, or ${G}`;
          }
        }
        z.length > 0 && (m += " or ");
      }
      switch (z.length) {
        case 0:
          break;
        case 1:
          z[0].toLowerCase() !== z[0] && (m += "an "), m += `${z[0]}`;
          break;
        case 2:
          m += `one of ${z[0]} or ${z[1]}`;
          break;
        default: {
          const G = z.pop();
          m += `one of ${z.join(", ")}, or ${G}`;
        }
      }
      if (x == null)
        m += `. Received ${x}`;
      else if (typeof x == "function" && x.name)
        m += `. Received function ${x.name}`;
      else if (typeof x == "object") {
        var K;
        if ((K = x.constructor) !== null && K !== void 0 && K.name)
          m += `. Received an instance of ${x.constructor.name}`;
        else {
          const G = e(x, {
            depth: -1
          });
          m += `. Received ${G}`;
        }
      } else {
        let G = e(x, {
          colors: !1
        });
        G.length > 25 && (G = `${G.slice(0, 25)}...`), m += `. Received type ${typeof x} (${G})`;
      }
      return m;
    },
    TypeError
  ), P(
    "ERR_INVALID_ARG_VALUE",
    (y, b, x = "is invalid") => {
      let m = e(b);
      return m.length > 128 && (m = m.slice(0, 128) + "..."), `The ${y.includes(".") ? "property" : "argument"} '${y}' ${x}. Received ${m}`;
    },
    TypeError
  ), P(
    "ERR_INVALID_RETURN_VALUE",
    (y, b, x) => {
      var m;
      const B = x != null && (m = x.constructor) !== null && m !== void 0 && m.name ? `instance of ${x.constructor.name}` : `type ${typeof x}`;
      return `Expected ${y} to be returned from the "${b}" function but got ${B}.`;
    },
    TypeError
  ), P(
    "ERR_MISSING_ARGS",
    (...y) => {
      p(y.length > 0, "At least one arg needs to be specified");
      let b;
      const x = y.length;
      switch (y = (Array.isArray(y) ? y : [y]).map((m) => `"${m}"`).join(" or "), x) {
        case 1:
          b += `The ${y[0]} argument`;
          break;
        case 2:
          b += `The ${y[0]} and ${y[1]} arguments`;
          break;
        default:
          {
            const m = y.pop();
            b += `The ${y.join(", ")}, and ${m} arguments`;
          }
          break;
      }
      return `${b} must be specified`;
    },
    TypeError
  ), P(
    "ERR_OUT_OF_RANGE",
    (y, b, x) => {
      p(b, 'Missing "range" argument');
      let m;
      if (Number.isInteger(x) && Math.abs(x) > 2 ** 32)
        m = w(String(x));
      else if (typeof x == "bigint") {
        m = String(x);
        const B = BigInt(2) ** BigInt(32);
        (x > B || x < -B) && (m = w(m)), m += "n";
      } else
        m = e(x);
      return `The value of "${y}" is out of range. It must be ${b}. Received ${m}`;
    },
    RangeError
  ), P("ERR_MULTIPLE_CALLBACK", "Callback called multiple times", Error), P("ERR_METHOD_NOT_IMPLEMENTED", "The %s method is not implemented", Error), P("ERR_STREAM_ALREADY_FINISHED", "Cannot call %s after a stream was finished", Error), P("ERR_STREAM_CANNOT_PIPE", "Cannot pipe, not readable", Error), P("ERR_STREAM_DESTROYED", "Cannot call %s after a stream was destroyed", Error), P("ERR_STREAM_NULL_VALUES", "May not write null values to stream", TypeError), P("ERR_STREAM_PREMATURE_CLOSE", "Premature close", Error), P("ERR_STREAM_PUSH_AFTER_EOF", "stream.push() after EOF", Error), P("ERR_STREAM_UNSHIFT_AFTER_END_EVENT", "stream.unshift() after end event", Error), P("ERR_STREAM_WRITE_AFTER_END", "write after end", Error), P("ERR_UNKNOWN_ENCODING", "Unknown encoding: %s", TypeError), Gt = {
    AbortError: v,
    aggregateTwoErrors: j(T),
    hideStackFrames: j,
    codes: h
  }, Gt;
}
var ft = { exports: {} }, $r;
function pt() {
  if ($r) return ft.exports;
  $r = 1;
  const { AbortController: l, AbortSignal: e } = typeof self < "u" ? self : typeof window < "u" ? window : (
    /* otherwise */
    void 0
  );
  return ft.exports = l, ft.exports.AbortSignal = e, ft.exports.default = l, ft.exports;
}
var mt = { exports: {} }, Ur;
function Tt() {
  if (Ur) return mt.exports;
  Ur = 1;
  var l = typeof Reflect == "object" ? Reflect : null, e = l && typeof l.apply == "function" ? l.apply : function(R, z, K) {
    return Function.prototype.apply.call(R, z, K);
  }, t;
  l && typeof l.ownKeys == "function" ? t = l.ownKeys : Object.getOwnPropertySymbols ? t = function(R) {
    return Object.getOwnPropertyNames(R).concat(Object.getOwnPropertySymbols(R));
  } : t = function(R) {
    return Object.getOwnPropertyNames(R);
  };
  function r(B) {
    console && console.warn && console.warn(B);
  }
  var s = Number.isNaN || function(R) {
    return R !== R;
  };
  function a() {
    a.init.call(this);
  }
  mt.exports = a, mt.exports.once = b, a.EventEmitter = a, a.prototype._events = void 0, a.prototype._eventsCount = 0, a.prototype._maxListeners = void 0;
  var f = 10;
  function o(B) {
    if (typeof B != "function")
      throw new TypeError('The "listener" argument must be of type Function. Received type ' + typeof B);
  }
  Object.defineProperty(a, "defaultMaxListeners", {
    enumerable: !0,
    get: function() {
      return f;
    },
    set: function(B) {
      if (typeof B != "number" || B < 0 || s(B))
        throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ' + B + ".");
      f = B;
    }
  }), a.init = function() {
    (this._events === void 0 || this._events === Object.getPrototypeOf(this)._events) && (this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0), this._maxListeners = this._maxListeners || void 0;
  }, a.prototype.setMaxListeners = function(R) {
    if (typeof R != "number" || R < 0 || s(R))
      throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received ' + R + ".");
    return this._maxListeners = R, this;
  };
  function h(B) {
    return B._maxListeners === void 0 ? a.defaultMaxListeners : B._maxListeners;
  }
  a.prototype.getMaxListeners = function() {
    return h(this);
  }, a.prototype.emit = function(R) {
    for (var z = [], K = 1; K < arguments.length; K++) z.push(arguments[K]);
    var G = R === "error", fe = this._events;
    if (fe !== void 0)
      G = G && fe.error === void 0;
    else if (!G)
      return !1;
    if (G) {
      var F;
      if (z.length > 0 && (F = z[0]), F instanceof Error)
        throw F;
      var O = new Error("Unhandled error." + (F ? " (" + F.message + ")" : ""));
      throw O.context = F, O;
    }
    var V = fe[R];
    if (V === void 0)
      return !1;
    if (typeof V == "function")
      e(V, this, z);
    else
      for (var L = V.length, ne = T(V, L), K = 0; K < L; ++K)
        e(ne[K], this, z);
    return !0;
  };
  function p(B, R, z, K) {
    var G, fe, F;
    if (o(z), fe = B._events, fe === void 0 ? (fe = B._events = /* @__PURE__ */ Object.create(null), B._eventsCount = 0) : (fe.newListener !== void 0 && (B.emit(
      "newListener",
      R,
      z.listener ? z.listener : z
    ), fe = B._events), F = fe[R]), F === void 0)
      F = fe[R] = z, ++B._eventsCount;
    else if (typeof F == "function" ? F = fe[R] = K ? [z, F] : [F, z] : K ? F.unshift(z) : F.push(z), G = h(B), G > 0 && F.length > G && !F.warned) {
      F.warned = !0;
      var O = new Error("Possible EventEmitter memory leak detected. " + F.length + " " + String(R) + " listeners added. Use emitter.setMaxListeners() to increase limit");
      O.name = "MaxListenersExceededWarning", O.emitter = B, O.type = R, O.count = F.length, r(O);
    }
    return B;
  }
  a.prototype.addListener = function(R, z) {
    return p(this, R, z, !1);
  }, a.prototype.on = a.prototype.addListener, a.prototype.prependListener = function(R, z) {
    return p(this, R, z, !0);
  };
  function w() {
    if (!this.fired)
      return this.target.removeListener(this.type, this.wrapFn), this.fired = !0, arguments.length === 0 ? this.listener.call(this.target) : this.listener.apply(this.target, arguments);
  }
  function S(B, R, z) {
    var K = { fired: !1, wrapFn: void 0, target: B, type: R, listener: z }, G = w.bind(K);
    return G.listener = z, K.wrapFn = G, G;
  }
  a.prototype.once = function(R, z) {
    return o(z), this.on(R, S(this, R, z)), this;
  }, a.prototype.prependOnceListener = function(R, z) {
    return o(z), this.prependListener(R, S(this, R, z)), this;
  }, a.prototype.removeListener = function(R, z) {
    var K, G, fe, F, O;
    if (o(z), G = this._events, G === void 0)
      return this;
    if (K = G[R], K === void 0)
      return this;
    if (K === z || K.listener === z)
      --this._eventsCount === 0 ? this._events = /* @__PURE__ */ Object.create(null) : (delete G[R], G.removeListener && this.emit("removeListener", R, K.listener || z));
    else if (typeof K != "function") {
      for (fe = -1, F = K.length - 1; F >= 0; F--)
        if (K[F] === z || K[F].listener === z) {
          O = K[F].listener, fe = F;
          break;
        }
      if (fe < 0)
        return this;
      fe === 0 ? K.shift() : v(K, fe), K.length === 1 && (G[R] = K[0]), G.removeListener !== void 0 && this.emit("removeListener", R, O || z);
    }
    return this;
  }, a.prototype.off = a.prototype.removeListener, a.prototype.removeAllListeners = function(R) {
    var z, K, G;
    if (K = this._events, K === void 0)
      return this;
    if (K.removeListener === void 0)
      return arguments.length === 0 ? (this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0) : K[R] !== void 0 && (--this._eventsCount === 0 ? this._events = /* @__PURE__ */ Object.create(null) : delete K[R]), this;
    if (arguments.length === 0) {
      var fe = Object.keys(K), F;
      for (G = 0; G < fe.length; ++G)
        F = fe[G], F !== "removeListener" && this.removeAllListeners(F);
      return this.removeAllListeners("removeListener"), this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0, this;
    }
    if (z = K[R], typeof z == "function")
      this.removeListener(R, z);
    else if (z !== void 0)
      for (G = z.length - 1; G >= 0; G--)
        this.removeListener(R, z[G]);
    return this;
  };
  function P(B, R, z) {
    var K = B._events;
    if (K === void 0)
      return [];
    var G = K[R];
    return G === void 0 ? [] : typeof G == "function" ? z ? [G.listener || G] : [G] : z ? y(G) : T(G, G.length);
  }
  a.prototype.listeners = function(R) {
    return P(this, R, !0);
  }, a.prototype.rawListeners = function(R) {
    return P(this, R, !1);
  }, a.listenerCount = function(B, R) {
    return typeof B.listenerCount == "function" ? B.listenerCount(R) : j.call(B, R);
  }, a.prototype.listenerCount = j;
  function j(B) {
    var R = this._events;
    if (R !== void 0) {
      var z = R[B];
      if (typeof z == "function")
        return 1;
      if (z !== void 0)
        return z.length;
    }
    return 0;
  }
  a.prototype.eventNames = function() {
    return this._eventsCount > 0 ? t(this._events) : [];
  };
  function T(B, R) {
    for (var z = new Array(R), K = 0; K < R; ++K)
      z[K] = B[K];
    return z;
  }
  function v(B, R) {
    for (; R + 1 < B.length; R++)
      B[R] = B[R + 1];
    B.pop();
  }
  function y(B) {
    for (var R = new Array(B.length), z = 0; z < R.length; ++z)
      R[z] = B[z].listener || B[z];
    return R;
  }
  function b(B, R) {
    return new Promise(function(z, K) {
      function G(F) {
        B.removeListener(R, fe), K(F);
      }
      function fe() {
        typeof B.removeListener == "function" && B.removeListener("error", G), z([].slice.call(arguments));
      }
      m(B, R, fe, { once: !0 }), R !== "error" && x(B, G, { once: !0 });
    });
  }
  function x(B, R, z) {
    typeof B.on == "function" && m(B, "error", R, z);
  }
  function m(B, R, z, K) {
    if (typeof B.on == "function")
      K.once ? B.once(R, z) : B.on(R, z);
    else if (typeof B.addEventListener == "function")
      B.addEventListener(R, function G(fe) {
        K.once && B.removeEventListener(R, G), z(fe);
      });
    else
      throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type ' + typeof B);
  }
  return mt.exports;
}
var qr;
function Fe() {
  return qr || (qr = 1, (function(l) {
    const e = $e(), { format: t, inspect: r } = Tn(), {
      codes: { ERR_INVALID_ARG_TYPE: s }
    } = Le(), { kResistStopPropagation: a, AggregateError: f, SymbolDispose: o } = Ae(), h = globalThis.AbortSignal || pt().AbortSignal, p = globalThis.AbortController || pt().AbortController, w = Object.getPrototypeOf(async function() {
    }).constructor, S = globalThis.Blob || e.Blob, P = typeof S < "u" ? function(y) {
      return y instanceof S;
    } : function(y) {
      return !1;
    }, j = (v, y) => {
      if (v !== void 0 && (v === null || typeof v != "object" || !("aborted" in v)))
        throw new s(y, "AbortSignal", v);
    }, T = (v, y) => {
      if (typeof v != "function")
        throw new s(y, "Function", v);
    };
    l.exports = {
      AggregateError: f,
      kEmptyObject: Object.freeze({}),
      once(v) {
        let y = !1;
        return function(...b) {
          y || (y = !0, v.apply(this, b));
        };
      },
      createDeferredPromise: function() {
        let v, y;
        return {
          promise: new Promise((x, m) => {
            v = x, y = m;
          }),
          resolve: v,
          reject: y
        };
      },
      promisify(v) {
        return new Promise((y, b) => {
          v((x, ...m) => x ? b(x) : y(...m));
        });
      },
      debuglog() {
        return function() {
        };
      },
      format: t,
      inspect: r,
      types: {
        isAsyncFunction(v) {
          return v instanceof w;
        },
        isArrayBufferView(v) {
          return ArrayBuffer.isView(v);
        }
      },
      isBlob: P,
      deprecate(v, y) {
        return v;
      },
      addAbortListener: Tt().addAbortListener || function(y, b) {
        if (y === void 0)
          throw new s("signal", "AbortSignal", y);
        j(y, "signal"), T(b, "listener");
        let x;
        return y.aborted ? queueMicrotask(() => b()) : (y.addEventListener("abort", b, {
          __proto__: null,
          once: !0,
          [a]: !0
        }), x = () => {
          y.removeEventListener("abort", b);
        }), {
          __proto__: null,
          [o]() {
            var m;
            (m = x) === null || m === void 0 || m();
          }
        };
      },
      AbortSignalAny: h.any || function(y) {
        if (y.length === 1)
          return y[0];
        const b = new p(), x = () => b.abort();
        return y.forEach((m) => {
          j(m, "signals"), m.addEventListener("abort", x, {
            once: !0
          });
        }), b.signal.addEventListener(
          "abort",
          () => {
            y.forEach((m) => m.removeEventListener("abort", x));
          },
          {
            once: !0
          }
        ), b.signal;
      }
    }, l.exports.promisify.custom = Symbol.for("nodejs.util.promisify.custom");
  })(qt)), qt.exports;
}
var xt = {}, Ht, Wr;
function _t() {
  if (Wr) return Ht;
  Wr = 1;
  const {
    ArrayIsArray: l,
    ArrayPrototypeIncludes: e,
    ArrayPrototypeJoin: t,
    ArrayPrototypeMap: r,
    NumberIsInteger: s,
    NumberIsNaN: a,
    NumberMAX_SAFE_INTEGER: f,
    NumberMIN_SAFE_INTEGER: o,
    NumberParseInt: h,
    ObjectPrototypeHasOwnProperty: p,
    RegExpPrototypeExec: w,
    String: S,
    StringPrototypeToUpperCase: P,
    StringPrototypeTrim: j
  } = Ae(), {
    hideStackFrames: T,
    codes: { ERR_SOCKET_BAD_PORT: v, ERR_INVALID_ARG_TYPE: y, ERR_INVALID_ARG_VALUE: b, ERR_OUT_OF_RANGE: x, ERR_UNKNOWN_SIGNAL: m }
  } = Le(), { normalizeEncoding: B } = Fe(), { isAsyncFunction: R, isArrayBufferView: z } = Fe().types, K = {};
  function G(A) {
    return A === (A | 0);
  }
  function fe(A) {
    return A === A >>> 0;
  }
  const F = /^[0-7]+$/, O = "must be a 32-bit unsigned integer or an octal string";
  function V(A, Q, Y) {
    if (typeof A > "u" && (A = Y), typeof A == "string") {
      if (w(F, A) === null)
        throw new b(Q, A, O);
      A = h(A, 8);
    }
    return se(A, Q), A;
  }
  const L = T((A, Q, Y = o, $ = f) => {
    if (typeof A != "number") throw new y(Q, "number", A);
    if (!s(A)) throw new x(Q, "an integer", A);
    if (A < Y || A > $) throw new x(Q, `>= ${Y} && <= ${$}`, A);
  }), ne = T((A, Q, Y = -2147483648, $ = 2147483647) => {
    if (typeof A != "number")
      throw new y(Q, "number", A);
    if (!s(A))
      throw new x(Q, "an integer", A);
    if (A < Y || A > $)
      throw new x(Q, `>= ${Y} && <= ${$}`, A);
  }), se = T((A, Q, Y = !1) => {
    if (typeof A != "number")
      throw new y(Q, "number", A);
    if (!s(A))
      throw new x(Q, "an integer", A);
    const $ = Y ? 1 : 0, me = 4294967295;
    if (A < $ || A > me)
      throw new x(Q, `>= ${$} && <= ${me}`, A);
  });
  function ue(A, Q) {
    if (typeof A != "string") throw new y(Q, "string", A);
  }
  function ye(A, Q, Y = void 0, $) {
    if (typeof A != "number") throw new y(Q, "number", A);
    if (Y != null && A < Y || $ != null && A > $ || (Y != null || $ != null) && a(A))
      throw new x(
        Q,
        `${Y != null ? `>= ${Y}` : ""}${Y != null && $ != null ? " && " : ""}${$ != null ? `<= ${$}` : ""}`,
        A
      );
  }
  const q = T((A, Q, Y) => {
    if (!e(Y, A)) {
      const me = "must be one of: " + t(
        r(Y, (Te) => typeof Te == "string" ? `'${Te}'` : S(Te)),
        ", "
      );
      throw new b(Q, A, me);
    }
  });
  function ae(A, Q) {
    if (typeof A != "boolean") throw new y(Q, "boolean", A);
  }
  function g(A, Q, Y) {
    return A == null || !p(A, Q) ? Y : A[Q];
  }
  const M = T((A, Q, Y = null) => {
    const $ = g(Y, "allowArray", !1), me = g(Y, "allowFunction", !1);
    if (!g(Y, "nullable", !1) && A === null || !$ && l(A) || typeof A != "object" && (!me || typeof A != "function"))
      throw new y(Q, "Object", A);
  }), J = T((A, Q) => {
    if (A != null && typeof A != "object" && typeof A != "function")
      throw new y(Q, "a dictionary", A);
  }), U = T((A, Q, Y = 0) => {
    if (!l(A))
      throw new y(Q, "Array", A);
    if (A.length < Y) {
      const $ = `must be longer than ${Y}`;
      throw new b(Q, A, $);
    }
  });
  function oe(A, Q) {
    U(A, Q);
    for (let Y = 0; Y < A.length; Y++)
      ue(A[Y], `${Q}[${Y}]`);
  }
  function ce(A, Q) {
    U(A, Q);
    for (let Y = 0; Y < A.length; Y++)
      ae(A[Y], `${Q}[${Y}]`);
  }
  function ge(A, Q) {
    U(A, Q);
    for (let Y = 0; Y < A.length; Y++) {
      const $ = A[Y], me = `${Q}[${Y}]`;
      if ($ == null)
        throw new y(me, "AbortSignal", $);
      he($, me);
    }
  }
  function pe(A, Q = "signal") {
    if (ue(A, Q), K[A] === void 0)
      throw K[P(A)] !== void 0 ? new m(A + " (signals must use all capital letters)") : new m(A);
  }
  const D = T((A, Q = "buffer") => {
    if (!z(A))
      throw new y(Q, ["Buffer", "TypedArray", "DataView"], A);
  });
  function H(A, Q) {
    const Y = B(Q), $ = A.length;
    if (Y === "hex" && $ % 2 !== 0)
      throw new b("encoding", Q, `is invalid for data of length ${$}`);
  }
  function ie(A, Q = "Port", Y = !0) {
    if (typeof A != "number" && typeof A != "string" || typeof A == "string" && j(A).length === 0 || +A !== +A >>> 0 || A > 65535 || A === 0 && !Y)
      throw new v(Q, A, Y);
    return A | 0;
  }
  const he = T((A, Q) => {
    if (A !== void 0 && (A === null || typeof A != "object" || !("aborted" in A)))
      throw new y(Q, "AbortSignal", A);
  }), de = T((A, Q) => {
    if (typeof A != "function") throw new y(Q, "Function", A);
  }), I = T((A, Q) => {
    if (typeof A != "function" || R(A)) throw new y(Q, "Function", A);
  }), N = T((A, Q) => {
    if (A !== void 0) throw new y(Q, "undefined", A);
  });
  function C(A, Q, Y) {
    if (!e(Y, A))
      throw new y(Q, `('${t(Y, "|")}')`, A);
  }
  const ee = /^(?:<[^>]*>)(?:\s*;\s*[^;"\s]+(?:=(")?[^;"\s]*\1)?)*$/;
  function X(A, Q) {
    if (typeof A > "u" || !w(ee, A))
      throw new b(
        Q,
        A,
        'must be an array or string of format "</styles.css>; rel=preload; as=style"'
      );
  }
  function Z(A) {
    if (typeof A == "string")
      return X(A, "hints"), A;
    if (l(A)) {
      const Q = A.length;
      let Y = "";
      if (Q === 0)
        return Y;
      for (let $ = 0; $ < Q; $++) {
        const me = A[$];
        X(me, "hints"), Y += me, $ !== Q - 1 && (Y += ", ");
      }
      return Y;
    }
    throw new b(
      "hints",
      A,
      'must be an array or string of format "</styles.css>; rel=preload; as=style"'
    );
  }
  return Ht = {
    isInt32: G,
    isUint32: fe,
    parseFileMode: V,
    validateArray: U,
    validateStringArray: oe,
    validateBooleanArray: ce,
    validateAbortSignalArray: ge,
    validateBoolean: ae,
    validateBuffer: D,
    validateDictionary: J,
    validateEncoding: H,
    validateFunction: de,
    validateInt32: ne,
    validateInteger: L,
    validateNumber: ye,
    validateObject: M,
    validateOneOf: q,
    validatePlainFunction: I,
    validatePort: ie,
    validateSignalName: pe,
    validateString: ue,
    validateUint32: se,
    validateUndefined: N,
    validateUnion: C,
    validateAbortSignal: he,
    validateLinkHeaderValue: Z
  }, Ht;
}
var Et = { exports: {} }, zt = { exports: {} }, Gr;
function ci() {
  if (Gr) return zt.exports;
  Gr = 1;
  var l = zt.exports = {}, e, t;
  function r() {
    throw new Error("setTimeout has not been defined");
  }
  function s() {
    throw new Error("clearTimeout has not been defined");
  }
  (function() {
    try {
      typeof setTimeout == "function" ? e = setTimeout : e = r;
    } catch {
      e = r;
    }
    try {
      typeof clearTimeout == "function" ? t = clearTimeout : t = s;
    } catch {
      t = s;
    }
  })();
  function a(v) {
    if (e === setTimeout)
      return setTimeout(v, 0);
    if ((e === r || !e) && setTimeout)
      return e = setTimeout, setTimeout(v, 0);
    try {
      return e(v, 0);
    } catch {
      try {
        return e.call(null, v, 0);
      } catch {
        return e.call(this, v, 0);
      }
    }
  }
  function f(v) {
    if (t === clearTimeout)
      return clearTimeout(v);
    if ((t === s || !t) && clearTimeout)
      return t = clearTimeout, clearTimeout(v);
    try {
      return t(v);
    } catch {
      try {
        return t.call(null, v);
      } catch {
        return t.call(this, v);
      }
    }
  }
  var o = [], h = !1, p, w = -1;
  function S() {
    !h || !p || (h = !1, p.length ? o = p.concat(o) : w = -1, o.length && P());
  }
  function P() {
    if (!h) {
      var v = a(S);
      h = !0;
      for (var y = o.length; y; ) {
        for (p = o, o = []; ++w < y; )
          p && p[w].run();
        w = -1, y = o.length;
      }
      p = null, h = !1, f(v);
    }
  }
  l.nextTick = function(v) {
    var y = new Array(arguments.length - 1);
    if (arguments.length > 1)
      for (var b = 1; b < arguments.length; b++)
        y[b - 1] = arguments[b];
    o.push(new j(v, y)), o.length === 1 && !h && a(P);
  };
  function j(v, y) {
    this.fun = v, this.array = y;
  }
  j.prototype.run = function() {
    this.fun.apply(null, this.array);
  }, l.title = "browser", l.browser = !0, l.env = {}, l.argv = [], l.version = "", l.versions = {};
  function T() {
  }
  return l.on = T, l.addListener = T, l.once = T, l.off = T, l.removeListener = T, l.removeAllListeners = T, l.emit = T, l.prependListener = T, l.prependOnceListener = T, l.listeners = function(v) {
    return [];
  }, l.binding = function(v) {
    throw new Error("process.binding is not supported");
  }, l.cwd = function() {
    return "/";
  }, l.chdir = function(v) {
    throw new Error("process.chdir is not supported");
  }, l.umask = function() {
    return 0;
  }, zt.exports;
}
var Qt, Hr;
function Je() {
  return Hr || (Hr = 1, Qt = ((e, t, r, s) => {
    if (t in e && e[t] === !0) {
      let a;
      for (const f of r)
        if (f in e && (a = e[f], s(a)))
          return a;
    }
    return e;
  })(ci(), "__esModule", ["default", "process"], (e) => "nextTick" in e)), Qt;
}
var Vt, zr;
function Ue() {
  if (zr) return Vt;
  zr = 1;
  const { SymbolAsyncIterator: l, SymbolIterator: e, SymbolFor: t } = Ae(), r = t("nodejs.stream.destroyed"), s = t("nodejs.stream.errored"), a = t("nodejs.stream.readable"), f = t("nodejs.stream.writable"), o = t("nodejs.stream.disturbed"), h = t("nodejs.webstream.isClosedPromise"), p = t("nodejs.webstream.controllerErrorFunction");
  function w(g, M = !1) {
    var J;
    return !!(g && typeof g.pipe == "function" && typeof g.on == "function" && (!M || typeof g.pause == "function" && typeof g.resume == "function") && (!g._writableState || ((J = g._readableState) === null || J === void 0 ? void 0 : J.readable) !== !1) && // Duplex
    (!g._writableState || g._readableState));
  }
  function S(g) {
    var M;
    return !!(g && typeof g.write == "function" && typeof g.on == "function" && (!g._readableState || ((M = g._writableState) === null || M === void 0 ? void 0 : M.writable) !== !1));
  }
  function P(g) {
    return !!(g && typeof g.pipe == "function" && g._readableState && typeof g.on == "function" && typeof g.write == "function");
  }
  function j(g) {
    return g && (g._readableState || g._writableState || typeof g.write == "function" && typeof g.on == "function" || typeof g.pipe == "function" && typeof g.on == "function");
  }
  function T(g) {
    return !!(g && !j(g) && typeof g.pipeThrough == "function" && typeof g.getReader == "function" && typeof g.cancel == "function");
  }
  function v(g) {
    return !!(g && !j(g) && typeof g.getWriter == "function" && typeof g.abort == "function");
  }
  function y(g) {
    return !!(g && !j(g) && typeof g.readable == "object" && typeof g.writable == "object");
  }
  function b(g) {
    return T(g) || v(g) || y(g);
  }
  function x(g, M) {
    return g == null ? !1 : M === !0 ? typeof g[l] == "function" : M === !1 ? typeof g[e] == "function" : typeof g[l] == "function" || typeof g[e] == "function";
  }
  function m(g) {
    if (!j(g)) return null;
    const M = g._writableState, J = g._readableState, U = M || J;
    return !!(g.destroyed || g[r] || U != null && U.destroyed);
  }
  function B(g) {
    if (!S(g)) return null;
    if (g.writableEnded === !0) return !0;
    const M = g._writableState;
    return M != null && M.errored ? !1 : typeof (M == null ? void 0 : M.ended) != "boolean" ? null : M.ended;
  }
  function R(g, M) {
    if (!S(g)) return null;
    if (g.writableFinished === !0) return !0;
    const J = g._writableState;
    return J != null && J.errored ? !1 : typeof (J == null ? void 0 : J.finished) != "boolean" ? null : !!(J.finished || M === !1 && J.ended === !0 && J.length === 0);
  }
  function z(g) {
    if (!w(g)) return null;
    if (g.readableEnded === !0) return !0;
    const M = g._readableState;
    return !M || M.errored ? !1 : typeof (M == null ? void 0 : M.ended) != "boolean" ? null : M.ended;
  }
  function K(g, M) {
    if (!w(g)) return null;
    const J = g._readableState;
    return J != null && J.errored ? !1 : typeof (J == null ? void 0 : J.endEmitted) != "boolean" ? null : !!(J.endEmitted || M === !1 && J.ended === !0 && J.length === 0);
  }
  function G(g) {
    return g && g[a] != null ? g[a] : typeof (g == null ? void 0 : g.readable) != "boolean" ? null : m(g) ? !1 : w(g) && g.readable && !K(g);
  }
  function fe(g) {
    return g && g[f] != null ? g[f] : typeof (g == null ? void 0 : g.writable) != "boolean" ? null : m(g) ? !1 : S(g) && g.writable && !B(g);
  }
  function F(g, M) {
    return j(g) ? m(g) ? !0 : !((M == null ? void 0 : M.readable) !== !1 && G(g) || (M == null ? void 0 : M.writable) !== !1 && fe(g)) : null;
  }
  function O(g) {
    var M, J;
    return j(g) ? g.writableErrored ? g.writableErrored : (M = (J = g._writableState) === null || J === void 0 ? void 0 : J.errored) !== null && M !== void 0 ? M : null : null;
  }
  function V(g) {
    var M, J;
    return j(g) ? g.readableErrored ? g.readableErrored : (M = (J = g._readableState) === null || J === void 0 ? void 0 : J.errored) !== null && M !== void 0 ? M : null : null;
  }
  function L(g) {
    if (!j(g))
      return null;
    if (typeof g.closed == "boolean")
      return g.closed;
    const M = g._writableState, J = g._readableState;
    return typeof (M == null ? void 0 : M.closed) == "boolean" || typeof (J == null ? void 0 : J.closed) == "boolean" ? (M == null ? void 0 : M.closed) || (J == null ? void 0 : J.closed) : typeof g._closed == "boolean" && ne(g) ? g._closed : null;
  }
  function ne(g) {
    return typeof g._closed == "boolean" && typeof g._defaultKeepAlive == "boolean" && typeof g._removedConnection == "boolean" && typeof g._removedContLen == "boolean";
  }
  function se(g) {
    return typeof g._sent100 == "boolean" && ne(g);
  }
  function ue(g) {
    var M;
    return typeof g._consuming == "boolean" && typeof g._dumped == "boolean" && ((M = g.req) === null || M === void 0 ? void 0 : M.upgradeOrConnect) === void 0;
  }
  function ye(g) {
    if (!j(g)) return null;
    const M = g._writableState, J = g._readableState, U = M || J;
    return !U && se(g) || !!(U && U.autoDestroy && U.emitClose && U.closed === !1);
  }
  function q(g) {
    var M;
    return !!(g && ((M = g[o]) !== null && M !== void 0 ? M : g.readableDidRead || g.readableAborted));
  }
  function ae(g) {
    var M, J, U, oe, ce, ge, pe, D, H, ie;
    return !!(g && ((M = (J = (U = (oe = (ce = (ge = g[s]) !== null && ge !== void 0 ? ge : g.readableErrored) !== null && ce !== void 0 ? ce : g.writableErrored) !== null && oe !== void 0 ? oe : (pe = g._readableState) === null || pe === void 0 ? void 0 : pe.errorEmitted) !== null && U !== void 0 ? U : (D = g._writableState) === null || D === void 0 ? void 0 : D.errorEmitted) !== null && J !== void 0 ? J : (H = g._readableState) === null || H === void 0 ? void 0 : H.errored) !== null && M !== void 0 ? M : !((ie = g._writableState) === null || ie === void 0) && ie.errored));
  }
  return Vt = {
    isDestroyed: m,
    kIsDestroyed: r,
    isDisturbed: q,
    kIsDisturbed: o,
    isErrored: ae,
    kIsErrored: s,
    isReadable: G,
    kIsReadable: a,
    kIsClosedPromise: h,
    kControllerErrorFunction: p,
    kIsWritable: f,
    isClosed: L,
    isDuplexNodeStream: P,
    isFinished: F,
    isIterable: x,
    isReadableNodeStream: w,
    isReadableStream: T,
    isReadableEnded: z,
    isReadableFinished: K,
    isReadableErrored: V,
    isNodeStream: j,
    isWebStream: b,
    isWritable: fe,
    isWritableNodeStream: S,
    isWritableStream: v,
    isWritableEnded: B,
    isWritableFinished: R,
    isWritableErrored: O,
    isServerRequest: ue,
    isServerResponse: se,
    willEmitClose: ye,
    isTransformStream: y
  }, Vt;
}
var Qr;
function ze() {
  if (Qr) return Et.exports;
  Qr = 1;
  const l = Je(), { AbortError: e, codes: t } = Le(), { ERR_INVALID_ARG_TYPE: r, ERR_STREAM_PREMATURE_CLOSE: s } = t, { kEmptyObject: a, once: f } = Fe(), { validateAbortSignal: o, validateFunction: h, validateObject: p, validateBoolean: w } = _t(), { Promise: S, PromisePrototypeThen: P, SymbolDispose: j } = Ae(), {
    isClosed: T,
    isReadable: v,
    isReadableNodeStream: y,
    isReadableStream: b,
    isReadableFinished: x,
    isReadableErrored: m,
    isWritable: B,
    isWritableNodeStream: R,
    isWritableStream: z,
    isWritableFinished: K,
    isWritableErrored: G,
    isNodeStream: fe,
    willEmitClose: F,
    kIsClosedPromise: O
  } = Ue();
  let V;
  function L(q) {
    return q.setHeader && typeof q.abort == "function";
  }
  const ne = () => {
  };
  function se(q, ae, g) {
    var M, J;
    if (arguments.length === 2 ? (g = ae, ae = a) : ae == null ? ae = a : p(ae, "options"), h(g, "callback"), o(ae.signal, "options.signal"), g = f(g), b(q) || z(q))
      return ue(q, ae, g);
    if (!fe(q))
      throw new r("stream", ["ReadableStream", "WritableStream", "Stream"], q);
    const U = (M = ae.readable) !== null && M !== void 0 ? M : y(q), oe = (J = ae.writable) !== null && J !== void 0 ? J : R(q), ce = q._writableState, ge = q._readableState, pe = () => {
      q.writable || ie();
    };
    let D = F(q) && y(q) === U && R(q) === oe, H = K(q, !1);
    const ie = () => {
      H = !0, q.destroyed && (D = !1), !(D && (!q.readable || U)) && (!U || he) && g.call(q);
    };
    let he = x(q, !1);
    const de = () => {
      he = !0, q.destroyed && (D = !1), !(D && (!q.writable || oe)) && (!oe || H) && g.call(q);
    }, I = (A) => {
      g.call(q, A);
    };
    let N = T(q);
    const C = () => {
      N = !0;
      const A = G(q) || m(q);
      if (A && typeof A != "boolean")
        return g.call(q, A);
      if (U && !he && y(q, !0) && !x(q, !1))
        return g.call(q, new s());
      if (oe && !H && !K(q, !1))
        return g.call(q, new s());
      g.call(q);
    }, ee = () => {
      N = !0;
      const A = G(q) || m(q);
      if (A && typeof A != "boolean")
        return g.call(q, A);
      g.call(q);
    }, X = () => {
      q.req.on("finish", ie);
    };
    L(q) ? (q.on("complete", ie), D || q.on("abort", C), q.req ? X() : q.on("request", X)) : oe && !ce && (q.on("end", pe), q.on("close", pe)), !D && typeof q.aborted == "boolean" && q.on("aborted", C), q.on("end", de), q.on("finish", ie), ae.error !== !1 && q.on("error", I), q.on("close", C), N ? l.nextTick(C) : ce != null && ce.errorEmitted || ge != null && ge.errorEmitted ? D || l.nextTick(ee) : (!U && (!D || v(q)) && (H || B(q) === !1) || !oe && (!D || B(q)) && (he || v(q) === !1) || ge && q.req && q.aborted) && l.nextTick(ee);
    const Z = () => {
      g = ne, q.removeListener("aborted", C), q.removeListener("complete", ie), q.removeListener("abort", C), q.removeListener("request", X), q.req && q.req.removeListener("finish", ie), q.removeListener("end", pe), q.removeListener("close", pe), q.removeListener("finish", ie), q.removeListener("end", de), q.removeListener("error", I), q.removeListener("close", C);
    };
    if (ae.signal && !N) {
      const A = () => {
        const Q = g;
        Z(), Q.call(
          q,
          new e(void 0, {
            cause: ae.signal.reason
          })
        );
      };
      if (ae.signal.aborted)
        l.nextTick(A);
      else {
        V = V || Fe().addAbortListener;
        const Q = V(ae.signal, A), Y = g;
        g = f((...$) => {
          Q[j](), Y.apply(q, $);
        });
      }
    }
    return Z;
  }
  function ue(q, ae, g) {
    let M = !1, J = ne;
    if (ae.signal)
      if (J = () => {
        M = !0, g.call(
          q,
          new e(void 0, {
            cause: ae.signal.reason
          })
        );
      }, ae.signal.aborted)
        l.nextTick(J);
      else {
        V = V || Fe().addAbortListener;
        const oe = V(ae.signal, J), ce = g;
        g = f((...ge) => {
          oe[j](), ce.apply(q, ge);
        });
      }
    const U = (...oe) => {
      M || l.nextTick(() => g.apply(q, oe));
    };
    return P(q[O].promise, U, U), ne;
  }
  function ye(q, ae) {
    var g;
    let M = !1;
    return ae === null && (ae = a), (g = ae) !== null && g !== void 0 && g.cleanup && (w(ae.cleanup, "cleanup"), M = ae.cleanup), new S((J, U) => {
      const oe = se(q, ae, (ce) => {
        M && oe(), ce ? U(ce) : J();
      });
    });
  }
  return Et.exports = se, Et.exports.finished = ye, Et.exports;
}
var Kt, Vr;
function nt() {
  if (Vr) return Kt;
  Vr = 1;
  const l = Je(), {
    aggregateTwoErrors: e,
    codes: { ERR_MULTIPLE_CALLBACK: t },
    AbortError: r
  } = Le(), { Symbol: s } = Ae(), { kIsDestroyed: a, isDestroyed: f, isFinished: o, isServerRequest: h } = Ue(), p = s("kDestroy"), w = s("kConstruct");
  function S(F, O, V) {
    F && (F.stack, O && !O.errored && (O.errored = F), V && !V.errored && (V.errored = F));
  }
  function P(F, O) {
    const V = this._readableState, L = this._writableState, ne = L || V;
    return L != null && L.destroyed || V != null && V.destroyed ? (typeof O == "function" && O(), this) : (S(F, L, V), L && (L.destroyed = !0), V && (V.destroyed = !0), ne.constructed ? j(this, F, O) : this.once(p, function(se) {
      j(this, e(se, F), O);
    }), this);
  }
  function j(F, O, V) {
    let L = !1;
    function ne(se) {
      if (L)
        return;
      L = !0;
      const ue = F._readableState, ye = F._writableState;
      S(se, ye, ue), ye && (ye.closed = !0), ue && (ue.closed = !0), typeof V == "function" && V(se), se ? l.nextTick(T, F, se) : l.nextTick(v, F);
    }
    try {
      F._destroy(O || null, ne);
    } catch (se) {
      ne(se);
    }
  }
  function T(F, O) {
    y(F, O), v(F);
  }
  function v(F) {
    const O = F._readableState, V = F._writableState;
    V && (V.closeEmitted = !0), O && (O.closeEmitted = !0), (V != null && V.emitClose || O != null && O.emitClose) && F.emit("close");
  }
  function y(F, O) {
    const V = F._readableState, L = F._writableState;
    L != null && L.errorEmitted || V != null && V.errorEmitted || (L && (L.errorEmitted = !0), V && (V.errorEmitted = !0), F.emit("error", O));
  }
  function b() {
    const F = this._readableState, O = this._writableState;
    F && (F.constructed = !0, F.closed = !1, F.closeEmitted = !1, F.destroyed = !1, F.errored = null, F.errorEmitted = !1, F.reading = !1, F.ended = F.readable === !1, F.endEmitted = F.readable === !1), O && (O.constructed = !0, O.destroyed = !1, O.closed = !1, O.closeEmitted = !1, O.errored = null, O.errorEmitted = !1, O.finalCalled = !1, O.prefinished = !1, O.ended = O.writable === !1, O.ending = O.writable === !1, O.finished = O.writable === !1);
  }
  function x(F, O, V) {
    const L = F._readableState, ne = F._writableState;
    if (ne != null && ne.destroyed || L != null && L.destroyed)
      return this;
    L != null && L.autoDestroy || ne != null && ne.autoDestroy ? F.destroy(O) : O && (O.stack, ne && !ne.errored && (ne.errored = O), L && !L.errored && (L.errored = O), V ? l.nextTick(y, F, O) : y(F, O));
  }
  function m(F, O) {
    if (typeof F._construct != "function")
      return;
    const V = F._readableState, L = F._writableState;
    V && (V.constructed = !1), L && (L.constructed = !1), F.once(w, O), !(F.listenerCount(w) > 1) && l.nextTick(B, F);
  }
  function B(F) {
    let O = !1;
    function V(L) {
      if (O) {
        x(F, L ?? new t());
        return;
      }
      O = !0;
      const ne = F._readableState, se = F._writableState, ue = se || ne;
      ne && (ne.constructed = !0), se && (se.constructed = !0), ue.destroyed ? F.emit(p, L) : L ? x(F, L, !0) : l.nextTick(R, F);
    }
    try {
      F._construct((L) => {
        l.nextTick(V, L);
      });
    } catch (L) {
      l.nextTick(V, L);
    }
  }
  function R(F) {
    F.emit(w);
  }
  function z(F) {
    return (F == null ? void 0 : F.setHeader) && typeof F.abort == "function";
  }
  function K(F) {
    F.emit("close");
  }
  function G(F, O) {
    F.emit("error", O), l.nextTick(K, F);
  }
  function fe(F, O) {
    !F || f(F) || (!O && !o(F) && (O = new r()), h(F) ? (F.socket = null, F.destroy(O)) : z(F) ? F.abort() : z(F.req) ? F.req.abort() : typeof F.destroy == "function" ? F.destroy(O) : typeof F.close == "function" ? F.close() : O ? l.nextTick(G, F, O) : l.nextTick(K, F), F.destroyed || (F[a] = !0));
  }
  return Kt = {
    construct: m,
    destroyer: fe,
    destroy: P,
    undestroy: b,
    errorOrDestroy: x
  }, Kt;
}
var Yt, Kr;
function yr() {
  if (Kr) return Yt;
  Kr = 1;
  const { ArrayIsArray: l, ObjectSetPrototypeOf: e } = Ae(), { EventEmitter: t } = Tt();
  function r(a) {
    t.call(this, a);
  }
  e(r.prototype, t.prototype), e(r, t), r.prototype.pipe = function(a, f) {
    const o = this;
    function h(v) {
      a.writable && a.write(v) === !1 && o.pause && o.pause();
    }
    o.on("data", h);
    function p() {
      o.readable && o.resume && o.resume();
    }
    a.on("drain", p), !a._isStdio && (!f || f.end !== !1) && (o.on("end", S), o.on("close", P));
    let w = !1;
    function S() {
      w || (w = !0, a.end());
    }
    function P() {
      w || (w = !0, typeof a.destroy == "function" && a.destroy());
    }
    function j(v) {
      var y;
      T(), ((y = this.listenerCount) === null || y === void 0 ? void 0 : y.call(this, "error")) === 0 && this.emit("error", v);
    }
    s(o, "error", j), s(a, "error", j);
    function T() {
      o.removeListener("data", h), a.removeListener("drain", p), o.removeListener("end", S), o.removeListener("close", P), o.removeListener("error", j), a.removeListener("error", j), o.removeListener("end", T), o.removeListener("close", T), a.removeListener("close", T);
    }
    return o.on("end", T), o.on("close", T), a.on("close", T), a.emit("pipe", o), a;
  };
  function s(a, f, o) {
    if (typeof a.prependListener == "function") return a.prependListener(f, o);
    !a._events || !a._events[f] ? a.on(f, o) : l(a._events[f]) ? a._events[f].unshift(o) : a._events[f] = [o, a._events[f]];
  }
  return Yt = {
    Stream: r,
    prependListener: s
  }, Yt;
}
var Jt = { exports: {} }, Yr;
function Nt() {
  return Yr || (Yr = 1, (function(l) {
    const { SymbolDispose: e } = Ae(), { AbortError: t, codes: r } = Le(), { isNodeStream: s, isWebStream: a, kControllerErrorFunction: f } = Ue(), o = ze(), { ERR_INVALID_ARG_TYPE: h } = r;
    let p;
    const w = (S, P) => {
      if (typeof S != "object" || !("aborted" in S))
        throw new h(P, "AbortSignal", S);
    };
    l.exports.addAbortSignal = function(P, j) {
      if (w(P, "signal"), !s(j) && !a(j))
        throw new h("stream", ["ReadableStream", "WritableStream", "Stream"], j);
      return l.exports.addAbortSignalNoValidate(P, j);
    }, l.exports.addAbortSignalNoValidate = function(S, P) {
      if (typeof S != "object" || !("aborted" in S))
        return P;
      const j = s(P) ? () => {
        P.destroy(
          new t(void 0, {
            cause: S.reason
          })
        );
      } : () => {
        P[f](
          new t(void 0, {
            cause: S.reason
          })
        );
      };
      if (S.aborted)
        j();
      else {
        p = p || Fe().addAbortListener;
        const T = p(S, j);
        o(P, T[e]);
      }
      return P;
    };
  })(Jt)), Jt.exports;
}
var Xt, Jr;
function di() {
  if (Jr) return Xt;
  Jr = 1;
  const { StringPrototypeSlice: l, SymbolIterator: e, TypedArrayPrototypeSet: t, Uint8Array: r } = Ae(), { Buffer: s } = $e(), { inspect: a } = Fe();
  return Xt = class {
    constructor() {
      this.head = null, this.tail = null, this.length = 0;
    }
    push(o) {
      const h = {
        data: o,
        next: null
      };
      this.length > 0 ? this.tail.next = h : this.head = h, this.tail = h, ++this.length;
    }
    unshift(o) {
      const h = {
        data: o,
        next: this.head
      };
      this.length === 0 && (this.tail = h), this.head = h, ++this.length;
    }
    shift() {
      if (this.length === 0) return;
      const o = this.head.data;
      return this.length === 1 ? this.head = this.tail = null : this.head = this.head.next, --this.length, o;
    }
    clear() {
      this.head = this.tail = null, this.length = 0;
    }
    join(o) {
      if (this.length === 0) return "";
      let h = this.head, p = "" + h.data;
      for (; (h = h.next) !== null; ) p += o + h.data;
      return p;
    }
    concat(o) {
      if (this.length === 0) return s.alloc(0);
      const h = s.allocUnsafe(o >>> 0);
      let p = this.head, w = 0;
      for (; p; )
        t(h, p.data, w), w += p.data.length, p = p.next;
      return h;
    }
    // Consumes a specified amount of bytes or characters from the buffered data.
    consume(o, h) {
      const p = this.head.data;
      if (o < p.length) {
        const w = p.slice(0, o);
        return this.head.data = p.slice(o), w;
      }
      return o === p.length ? this.shift() : h ? this._getString(o) : this._getBuffer(o);
    }
    first() {
      return this.head.data;
    }
    *[e]() {
      for (let o = this.head; o; o = o.next)
        yield o.data;
    }
    // Consumes a specified amount of characters from the buffered data.
    _getString(o) {
      let h = "", p = this.head, w = 0;
      do {
        const S = p.data;
        if (o > S.length)
          h += S, o -= S.length;
        else {
          o === S.length ? (h += S, ++w, p.next ? this.head = p.next : this.head = this.tail = null) : (h += l(S, 0, o), this.head = p, p.data = l(S, o));
          break;
        }
        ++w;
      } while ((p = p.next) !== null);
      return this.length -= w, h;
    }
    // Consumes a specified amount of bytes from the buffered data.
    _getBuffer(o) {
      const h = s.allocUnsafe(o), p = o;
      let w = this.head, S = 0;
      do {
        const P = w.data;
        if (o > P.length)
          t(h, P, p - o), o -= P.length;
        else {
          o === P.length ? (t(h, P, p - o), ++S, w.next ? this.head = w.next : this.head = this.tail = null) : (t(h, new r(P.buffer, P.byteOffset, o), p - o), this.head = w, w.data = P.slice(o));
          break;
        }
        ++S;
      } while ((w = w.next) !== null);
      return this.length -= S, h;
    }
    // Make sure the linked list only shows the minimal necessary information.
    [Symbol.for("nodejs.util.inspect.custom")](o, h) {
      return a(this, {
        ...h,
        // Only inspect one level.
        depth: 0,
        // It should not recurse.
        customInspect: !1
      });
    }
  }, Xt;
}
var Zt, Xr;
function Bt() {
  if (Xr) return Zt;
  Xr = 1;
  const { MathFloor: l, NumberIsInteger: e } = Ae(), { validateInteger: t } = _t(), { ERR_INVALID_ARG_VALUE: r } = Le().codes;
  let s = 16 * 1024, a = 16;
  function f(w, S, P) {
    return w.highWaterMark != null ? w.highWaterMark : S ? w[P] : null;
  }
  function o(w) {
    return w ? a : s;
  }
  function h(w, S) {
    t(S, "value", 0), w ? a = S : s = S;
  }
  function p(w, S, P, j) {
    const T = f(S, j, P);
    if (T != null) {
      if (!e(T) || T < 0) {
        const v = j ? `options.${P}` : "options.highWaterMark";
        throw new r(v, T);
      }
      return l(T);
    }
    return o(w.objectMode);
  }
  return Zt = {
    getHighWaterMark: p,
    getDefaultHighWaterMark: o,
    setDefaultHighWaterMark: h
  }, Zt;
}
var er = {}, St = { exports: {} };
/*! safe-buffer. MIT License. Feross Aboukhadijeh <https://feross.org/opensource> */
var Zr;
function hi() {
  return Zr || (Zr = 1, (function(l, e) {
    var t = $e(), r = t.Buffer;
    function s(f, o) {
      for (var h in f)
        o[h] = f[h];
    }
    r.from && r.alloc && r.allocUnsafe && r.allocUnsafeSlow ? l.exports = t : (s(t, e), e.Buffer = a);
    function a(f, o, h) {
      return r(f, o, h);
    }
    a.prototype = Object.create(r.prototype), s(r, a), a.from = function(f, o, h) {
      if (typeof f == "number")
        throw new TypeError("Argument must not be a number");
      return r(f, o, h);
    }, a.alloc = function(f, o, h) {
      if (typeof f != "number")
        throw new TypeError("Argument must be a number");
      var p = r(f);
      return o !== void 0 ? typeof h == "string" ? p.fill(o, h) : p.fill(o) : p.fill(0), p;
    }, a.allocUnsafe = function(f) {
      if (typeof f != "number")
        throw new TypeError("Argument must be a number");
      return r(f);
    }, a.allocUnsafeSlow = function(f) {
      if (typeof f != "number")
        throw new TypeError("Argument must be a number");
      return t.SlowBuffer(f);
    };
  })(St, St.exports)), St.exports;
}
var en;
function pi() {
  if (en) return er;
  en = 1;
  var l = hi().Buffer, e = l.isEncoding || function(b) {
    switch (b = "" + b, b && b.toLowerCase()) {
      case "hex":
      case "utf8":
      case "utf-8":
      case "ascii":
      case "binary":
      case "base64":
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
      case "raw":
        return !0;
      default:
        return !1;
    }
  };
  function t(b) {
    if (!b) return "utf8";
    for (var x; ; )
      switch (b) {
        case "utf8":
        case "utf-8":
          return "utf8";
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return "utf16le";
        case "latin1":
        case "binary":
          return "latin1";
        case "base64":
        case "ascii":
        case "hex":
          return b;
        default:
          if (x) return;
          b = ("" + b).toLowerCase(), x = !0;
      }
  }
  function r(b) {
    var x = t(b);
    if (typeof x != "string" && (l.isEncoding === e || !e(b))) throw new Error("Unknown encoding: " + b);
    return x || b;
  }
  er.StringDecoder = s;
  function s(b) {
    this.encoding = r(b);
    var x;
    switch (this.encoding) {
      case "utf16le":
        this.text = S, this.end = P, x = 4;
        break;
      case "utf8":
        this.fillLast = h, x = 4;
        break;
      case "base64":
        this.text = j, this.end = T, x = 3;
        break;
      default:
        this.write = v, this.end = y;
        return;
    }
    this.lastNeed = 0, this.lastTotal = 0, this.lastChar = l.allocUnsafe(x);
  }
  s.prototype.write = function(b) {
    if (b.length === 0) return "";
    var x, m;
    if (this.lastNeed) {
      if (x = this.fillLast(b), x === void 0) return "";
      m = this.lastNeed, this.lastNeed = 0;
    } else
      m = 0;
    return m < b.length ? x ? x + this.text(b, m) : this.text(b, m) : x || "";
  }, s.prototype.end = w, s.prototype.text = p, s.prototype.fillLast = function(b) {
    if (this.lastNeed <= b.length)
      return b.copy(this.lastChar, this.lastTotal - this.lastNeed, 0, this.lastNeed), this.lastChar.toString(this.encoding, 0, this.lastTotal);
    b.copy(this.lastChar, this.lastTotal - this.lastNeed, 0, b.length), this.lastNeed -= b.length;
  };
  function a(b) {
    return b <= 127 ? 0 : b >> 5 === 6 ? 2 : b >> 4 === 14 ? 3 : b >> 3 === 30 ? 4 : b >> 6 === 2 ? -1 : -2;
  }
  function f(b, x, m) {
    var B = x.length - 1;
    if (B < m) return 0;
    var R = a(x[B]);
    return R >= 0 ? (R > 0 && (b.lastNeed = R - 1), R) : --B < m || R === -2 ? 0 : (R = a(x[B]), R >= 0 ? (R > 0 && (b.lastNeed = R - 2), R) : --B < m || R === -2 ? 0 : (R = a(x[B]), R >= 0 ? (R > 0 && (R === 2 ? R = 0 : b.lastNeed = R - 3), R) : 0));
  }
  function o(b, x, m) {
    if ((x[0] & 192) !== 128)
      return b.lastNeed = 0, "�";
    if (b.lastNeed > 1 && x.length > 1) {
      if ((x[1] & 192) !== 128)
        return b.lastNeed = 1, "�";
      if (b.lastNeed > 2 && x.length > 2 && (x[2] & 192) !== 128)
        return b.lastNeed = 2, "�";
    }
  }
  function h(b) {
    var x = this.lastTotal - this.lastNeed, m = o(this, b);
    if (m !== void 0) return m;
    if (this.lastNeed <= b.length)
      return b.copy(this.lastChar, x, 0, this.lastNeed), this.lastChar.toString(this.encoding, 0, this.lastTotal);
    b.copy(this.lastChar, x, 0, b.length), this.lastNeed -= b.length;
  }
  function p(b, x) {
    var m = f(this, b, x);
    if (!this.lastNeed) return b.toString("utf8", x);
    this.lastTotal = m;
    var B = b.length - (m - this.lastNeed);
    return b.copy(this.lastChar, 0, B), b.toString("utf8", x, B);
  }
  function w(b) {
    var x = b && b.length ? this.write(b) : "";
    return this.lastNeed ? x + "�" : x;
  }
  function S(b, x) {
    if ((b.length - x) % 2 === 0) {
      var m = b.toString("utf16le", x);
      if (m) {
        var B = m.charCodeAt(m.length - 1);
        if (B >= 55296 && B <= 56319)
          return this.lastNeed = 2, this.lastTotal = 4, this.lastChar[0] = b[b.length - 2], this.lastChar[1] = b[b.length - 1], m.slice(0, -1);
      }
      return m;
    }
    return this.lastNeed = 1, this.lastTotal = 2, this.lastChar[0] = b[b.length - 1], b.toString("utf16le", x, b.length - 1);
  }
  function P(b) {
    var x = b && b.length ? this.write(b) : "";
    if (this.lastNeed) {
      var m = this.lastTotal - this.lastNeed;
      return x + this.lastChar.toString("utf16le", 0, m);
    }
    return x;
  }
  function j(b, x) {
    var m = (b.length - x) % 3;
    return m === 0 ? b.toString("base64", x) : (this.lastNeed = 3 - m, this.lastTotal = 3, m === 1 ? this.lastChar[0] = b[b.length - 1] : (this.lastChar[0] = b[b.length - 2], this.lastChar[1] = b[b.length - 1]), b.toString("base64", x, b.length - m));
  }
  function T(b) {
    var x = b && b.length ? this.write(b) : "";
    return this.lastNeed ? x + this.lastChar.toString("base64", 0, 3 - this.lastNeed) : x;
  }
  function v(b) {
    return b.toString(this.encoding);
  }
  function y(b) {
    return b && b.length ? this.write(b) : "";
  }
  return er;
}
var tr, tn;
function Nn() {
  if (tn) return tr;
  tn = 1;
  const l = Je(), { PromisePrototypeThen: e, SymbolAsyncIterator: t, SymbolIterator: r } = Ae(), { Buffer: s } = $e(), { ERR_INVALID_ARG_TYPE: a, ERR_STREAM_NULL_VALUES: f } = Le().codes;
  function o(h, p, w) {
    let S;
    if (typeof p == "string" || p instanceof s)
      return new h({
        objectMode: !0,
        ...w,
        read() {
          this.push(p), this.push(null);
        }
      });
    let P;
    if (p && p[t])
      P = !0, S = p[t]();
    else if (p && p[r])
      P = !1, S = p[r]();
    else
      throw new a("iterable", ["Iterable"], p);
    const j = new h({
      objectMode: !0,
      highWaterMark: 1,
      // TODO(ronag): What options should be allowed?
      ...w
    });
    let T = !1;
    j._read = function() {
      T || (T = !0, y());
    }, j._destroy = function(b, x) {
      e(
        v(b),
        () => l.nextTick(x, b),
        // nextTick is here in case cb throws
        (m) => l.nextTick(x, m || b)
      );
    };
    async function v(b) {
      const x = b != null, m = typeof S.throw == "function";
      if (x && m) {
        const { value: B, done: R } = await S.throw(b);
        if (await B, R)
          return;
      }
      if (typeof S.return == "function") {
        const { value: B } = await S.return();
        await B;
      }
    }
    async function y() {
      for (; ; ) {
        try {
          const { value: b, done: x } = P ? await S.next() : S.next();
          if (x)
            j.push(null);
          else {
            const m = b && typeof b.then == "function" ? await b : b;
            if (m === null)
              throw T = !1, new f();
            if (j.push(m))
              continue;
            T = !1;
          }
        } catch (b) {
          j.destroy(b);
        }
        break;
      }
    }
    return j;
  }
  return tr = o, tr;
}
var rr, rn;
function jt() {
  if (rn) return rr;
  rn = 1;
  const l = Je(), {
    ArrayPrototypeIndexOf: e,
    NumberIsInteger: t,
    NumberIsNaN: r,
    NumberParseInt: s,
    ObjectDefineProperties: a,
    ObjectKeys: f,
    ObjectSetPrototypeOf: o,
    Promise: h,
    SafeSet: p,
    SymbolAsyncDispose: w,
    SymbolAsyncIterator: S,
    Symbol: P
  } = Ae();
  rr = $, $.ReadableState = Y;
  const { EventEmitter: j } = Tt(), { Stream: T, prependListener: v } = yr(), { Buffer: y } = $e(), { addAbortSignal: b } = Nt(), x = ze();
  let m = Fe().debuglog("stream", (c) => {
    m = c;
  });
  const B = di(), R = nt(), { getHighWaterMark: z, getDefaultHighWaterMark: K } = Bt(), {
    aggregateTwoErrors: G,
    codes: {
      ERR_INVALID_ARG_TYPE: fe,
      ERR_METHOD_NOT_IMPLEMENTED: F,
      ERR_OUT_OF_RANGE: O,
      ERR_STREAM_PUSH_AFTER_EOF: V,
      ERR_STREAM_UNSHIFT_AFTER_END_EVENT: L
    },
    AbortError: ne
  } = Le(), { validateObject: se } = _t(), ue = P("kPaused"), { StringDecoder: ye } = pi(), q = Nn();
  o($.prototype, T.prototype), o($, T);
  const ae = () => {
  }, { errorOrDestroy: g } = R, M = 1, J = 2, U = 4, oe = 8, ce = 16, ge = 32, pe = 64, D = 128, H = 256, ie = 512, he = 1024, de = 2048, I = 4096, N = 8192, C = 16384, ee = 32768, X = 65536, Z = 1 << 17, A = 1 << 18;
  function Q(c) {
    return {
      enumerable: !1,
      get() {
        return (this.state & c) !== 0;
      },
      set(_) {
        _ ? this.state |= c : this.state &= ~c;
      }
    };
  }
  a(Y.prototype, {
    objectMode: Q(M),
    ended: Q(J),
    endEmitted: Q(U),
    reading: Q(oe),
    // Stream is still being constructed and cannot be
    // destroyed until construction finished or failed.
    // Async construction is opt in, therefore we start as
    // constructed.
    constructed: Q(ce),
    // A flag to be able to tell if the event 'readable'/'data' is emitted
    // immediately, or on a later tick.  We set this to true at first, because
    // any actions that shouldn't happen until "later" should generally also
    // not happen before the first read call.
    sync: Q(ge),
    // Whenever we return null, then we set a flag to say
    // that we're awaiting a 'readable' event emission.
    needReadable: Q(pe),
    emittedReadable: Q(D),
    readableListening: Q(H),
    resumeScheduled: Q(ie),
    // True if the error was already emitted and should not be thrown again.
    errorEmitted: Q(he),
    emitClose: Q(de),
    autoDestroy: Q(I),
    // Has it been destroyed.
    destroyed: Q(N),
    // Indicates whether the stream has finished destroying.
    closed: Q(C),
    // True if close has been emitted or would have been emitted
    // depending on emitClose.
    closeEmitted: Q(ee),
    multiAwaitDrain: Q(X),
    // If true, a maybeReadMore has been scheduled.
    readingMore: Q(Z),
    dataEmitted: Q(A)
  });
  function Y(c, _, te) {
    typeof te != "boolean" && (te = _ instanceof De()), this.state = de | I | ce | ge, c && c.objectMode && (this.state |= M), te && c && c.readableObjectMode && (this.state |= M), this.highWaterMark = c ? z(this, c, "readableHighWaterMark", te) : K(!1), this.buffer = new B(), this.length = 0, this.pipes = [], this.flowing = null, this[ue] = null, c && c.emitClose === !1 && (this.state &= ~de), c && c.autoDestroy === !1 && (this.state &= ~I), this.errored = null, this.defaultEncoding = c && c.defaultEncoding || "utf8", this.awaitDrainWriters = null, this.decoder = null, this.encoding = null, c && c.encoding && (this.decoder = new ye(c.encoding), this.encoding = c.encoding);
  }
  function $(c) {
    if (!(this instanceof $)) return new $(c);
    const _ = this instanceof De();
    this._readableState = new Y(c, this, _), c && (typeof c.read == "function" && (this._read = c.read), typeof c.destroy == "function" && (this._destroy = c.destroy), typeof c.construct == "function" && (this._construct = c.construct), c.signal && !_ && b(c.signal, this)), T.call(this, c), R.construct(this, () => {
      this._readableState.needReadable && E(this, this._readableState);
    });
  }
  $.prototype.destroy = R.destroy, $.prototype._undestroy = R.undestroy, $.prototype._destroy = function(c, _) {
    _(c);
  }, $.prototype[j.captureRejectionSymbol] = function(c) {
    this.destroy(c);
  }, $.prototype[w] = function() {
    let c;
    return this.destroyed || (c = this.readableEnded ? null : new ne(), this.destroy(c)), new h((_, te) => x(this, (re) => re && re !== c ? te(re) : _(null)));
  }, $.prototype.push = function(c, _) {
    return me(this, c, _, !1);
  }, $.prototype.unshift = function(c, _) {
    return me(this, c, _, !0);
  };
  function me(c, _, te, re) {
    m("readableAddChunk", _);
    const le = c._readableState;
    let Ne;
    if ((le.state & M) === 0 && (typeof _ == "string" ? (te = te || le.defaultEncoding, le.encoding !== te && (re && le.encoding ? _ = y.from(_, te).toString(le.encoding) : (_ = y.from(_, te), te = ""))) : _ instanceof y ? te = "" : T._isUint8Array(_) ? (_ = T._uint8ArrayToBuffer(_), te = "") : _ != null && (Ne = new fe("chunk", ["string", "Buffer", "Uint8Array"], _))), Ne)
      g(c, Ne);
    else if (_ === null)
      le.state &= ~oe, n(c, le);
    else if ((le.state & M) !== 0 || _ && _.length > 0)
      if (re)
        if ((le.state & U) !== 0) g(c, new L());
        else {
          if (le.destroyed || le.errored) return !1;
          Te(c, le, _, !0);
        }
      else if (le.ended)
        g(c, new V());
      else {
        if (le.destroyed || le.errored)
          return !1;
        le.state &= ~oe, le.decoder && !te ? (_ = le.decoder.write(_), le.objectMode || _.length !== 0 ? Te(c, le, _, !1) : E(c, le)) : Te(c, le, _, !1);
      }
    else re || (le.state &= ~oe, E(c, le));
    return !le.ended && (le.length < le.highWaterMark || le.length === 0);
  }
  function Te(c, _, te, re) {
    _.flowing && _.length === 0 && !_.sync && c.listenerCount("data") > 0 ? ((_.state & X) !== 0 ? _.awaitDrainWriters.clear() : _.awaitDrainWriters = null, _.dataEmitted = !0, c.emit("data", te)) : (_.length += _.objectMode ? 1 : te.length, re ? _.buffer.unshift(te) : _.buffer.push(te), (_.state & pe) !== 0 && i(c)), E(c, _);
  }
  $.prototype.isPaused = function() {
    const c = this._readableState;
    return c[ue] === !0 || c.flowing === !1;
  }, $.prototype.setEncoding = function(c) {
    const _ = new ye(c);
    this._readableState.decoder = _, this._readableState.encoding = this._readableState.decoder.encoding;
    const te = this._readableState.buffer;
    let re = "";
    for (const le of te)
      re += _.write(le);
    return te.clear(), re !== "" && te.push(re), this._readableState.length = re.length, this;
  };
  const we = 1073741824;
  function je(c) {
    if (c > we)
      throw new O("size", "<= 1GiB", c);
    return c--, c |= c >>> 1, c |= c >>> 2, c |= c >>> 4, c |= c >>> 8, c |= c >>> 16, c++, c;
  }
  function u(c, _) {
    return c <= 0 || _.length === 0 && _.ended ? 0 : (_.state & M) !== 0 ? 1 : r(c) ? _.flowing && _.length ? _.buffer.first().length : _.length : c <= _.length ? c : _.ended ? _.length : 0;
  }
  $.prototype.read = function(c) {
    m("read", c), c === void 0 ? c = NaN : t(c) || (c = s(c, 10));
    const _ = this._readableState, te = c;
    if (c > _.highWaterMark && (_.highWaterMark = je(c)), c !== 0 && (_.state &= ~D), c === 0 && _.needReadable && ((_.highWaterMark !== 0 ? _.length >= _.highWaterMark : _.length > 0) || _.ended))
      return m("read: emitReadable", _.length, _.ended), _.length === 0 && _.ended ? Lt(this) : i(this), null;
    if (c = u(c, _), c === 0 && _.ended)
      return _.length === 0 && Lt(this), null;
    let re = (_.state & pe) !== 0;
    if (m("need readable", re), (_.length === 0 || _.length - c < _.highWaterMark) && (re = !0, m("length less than watermark", re)), _.ended || _.reading || _.destroyed || _.errored || !_.constructed)
      re = !1, m("reading, ended or constructing", re);
    else if (re) {
      m("do read"), _.state |= oe | ge, _.length === 0 && (_.state |= pe);
      try {
        this._read(_.highWaterMark);
      } catch (Ne) {
        g(this, Ne);
      }
      _.state &= ~ge, _.reading || (c = u(te, _));
    }
    let le;
    return c > 0 ? le = xr(c, _) : le = null, le === null ? (_.needReadable = _.length <= _.highWaterMark, c = 0) : (_.length -= c, _.multiAwaitDrain ? _.awaitDrainWriters.clear() : _.awaitDrainWriters = null), _.length === 0 && (_.ended || (_.needReadable = !0), te !== c && _.ended && Lt(this)), le !== null && !_.errorEmitted && !_.closeEmitted && (_.dataEmitted = !0, this.emit("data", le)), le;
  };
  function n(c, _) {
    if (m("onEofChunk"), !_.ended) {
      if (_.decoder) {
        const te = _.decoder.end();
        te && te.length && (_.buffer.push(te), _.length += _.objectMode ? 1 : te.length);
      }
      _.ended = !0, _.sync ? i(c) : (_.needReadable = !1, _.emittedReadable = !0, d(c));
    }
  }
  function i(c) {
    const _ = c._readableState;
    m("emitReadable", _.needReadable, _.emittedReadable), _.needReadable = !1, _.emittedReadable || (m("emitReadable", _.flowing), _.emittedReadable = !0, l.nextTick(d, c));
  }
  function d(c) {
    const _ = c._readableState;
    m("emitReadable_", _.destroyed, _.length, _.ended), !_.destroyed && !_.errored && (_.length || _.ended) && (c.emit("readable"), _.emittedReadable = !1), _.needReadable = !_.flowing && !_.ended && _.length <= _.highWaterMark, Ee(c);
  }
  function E(c, _) {
    !_.readingMore && _.constructed && (_.readingMore = !0, l.nextTick(k, c, _));
  }
  function k(c, _) {
    for (; !_.reading && !_.ended && (_.length < _.highWaterMark || _.flowing && _.length === 0); ) {
      const te = _.length;
      if (m("maybeReadMore read 0"), c.read(0), te === _.length)
        break;
    }
    _.readingMore = !1;
  }
  $.prototype._read = function(c) {
    throw new F("_read()");
  }, $.prototype.pipe = function(c, _) {
    const te = this, re = this._readableState;
    re.pipes.length === 1 && (re.multiAwaitDrain || (re.multiAwaitDrain = !0, re.awaitDrainWriters = new p(re.awaitDrainWriters ? [re.awaitDrainWriters] : []))), re.pipes.push(c), m("pipe count=%d opts=%j", re.pipes.length, _);
    const Ne = (!_ || _.end !== !1) && c !== l.stdout && c !== l.stderr ? Sr : it;
    re.endEmitted ? l.nextTick(Ne) : te.once("end", Ne), c.on("unpipe", ke);
    function ke(Ve, Me) {
      m("onunpipe"), Ve === te && Me && Me.hasUnpiped === !1 && (Me.hasUnpiped = !0, Wn());
    }
    function Sr() {
      m("onend"), c.end();
    }
    let Qe, Ir = !1;
    function Wn() {
      m("cleanup"), c.removeListener("close", kt), c.removeListener("finish", Ot), Qe && c.removeListener("drain", Qe), c.removeListener("error", Ft), c.removeListener("unpipe", ke), te.removeListener("end", Sr), te.removeListener("end", it), te.removeListener("data", Ar), Ir = !0, Qe && re.awaitDrainWriters && (!c._writableState || c._writableState.needDrain) && Qe();
    }
    function Rr() {
      Ir || (re.pipes.length === 1 && re.pipes[0] === c ? (m("false write response, pause", 0), re.awaitDrainWriters = c, re.multiAwaitDrain = !1) : re.pipes.length > 1 && re.pipes.includes(c) && (m("false write response, pause", re.awaitDrainWriters.size), re.awaitDrainWriters.add(c)), te.pause()), Qe || (Qe = W(te, c), c.on("drain", Qe));
    }
    te.on("data", Ar);
    function Ar(Ve) {
      m("ondata");
      const Me = c.write(Ve);
      m("dest.write", Me), Me === !1 && Rr();
    }
    function Ft(Ve) {
      if (m("onerror", Ve), it(), c.removeListener("error", Ft), c.listenerCount("error") === 0) {
        const Me = c._writableState || c._readableState;
        Me && !Me.errorEmitted ? g(c, Ve) : c.emit("error", Ve);
      }
    }
    v(c, "error", Ft);
    function kt() {
      c.removeListener("finish", Ot), it();
    }
    c.once("close", kt);
    function Ot() {
      m("onfinish"), c.removeListener("close", kt), it();
    }
    c.once("finish", Ot);
    function it() {
      m("unpipe"), te.unpipe(c);
    }
    return c.emit("pipe", te), c.writableNeedDrain === !0 ? Rr() : re.flowing || (m("pipe resume"), te.resume()), c;
  };
  function W(c, _) {
    return function() {
      const re = c._readableState;
      re.awaitDrainWriters === _ ? (m("pipeOnDrain", 1), re.awaitDrainWriters = null) : re.multiAwaitDrain && (m("pipeOnDrain", re.awaitDrainWriters.size), re.awaitDrainWriters.delete(_)), (!re.awaitDrainWriters || re.awaitDrainWriters.size === 0) && c.listenerCount("data") && c.resume();
    };
  }
  $.prototype.unpipe = function(c) {
    const _ = this._readableState, te = {
      hasUnpiped: !1
    };
    if (_.pipes.length === 0) return this;
    if (!c) {
      const le = _.pipes;
      _.pipes = [], this.pause();
      for (let Ne = 0; Ne < le.length; Ne++)
        le[Ne].emit("unpipe", this, {
          hasUnpiped: !1
        });
      return this;
    }
    const re = e(_.pipes, c);
    return re === -1 ? this : (_.pipes.splice(re, 1), _.pipes.length === 0 && this.pause(), c.emit("unpipe", this, te), this);
  }, $.prototype.on = function(c, _) {
    const te = T.prototype.on.call(this, c, _), re = this._readableState;
    return c === "data" ? (re.readableListening = this.listenerCount("readable") > 0, re.flowing !== !1 && this.resume()) : c === "readable" && !re.endEmitted && !re.readableListening && (re.readableListening = re.needReadable = !0, re.flowing = !1, re.emittedReadable = !1, m("on readable", re.length, re.reading), re.length ? i(this) : re.reading || l.nextTick(Ie, this)), te;
  }, $.prototype.addListener = $.prototype.on, $.prototype.removeListener = function(c, _) {
    const te = T.prototype.removeListener.call(this, c, _);
    return c === "readable" && l.nextTick(be, this), te;
  }, $.prototype.off = $.prototype.removeListener, $.prototype.removeAllListeners = function(c) {
    const _ = T.prototype.removeAllListeners.apply(this, arguments);
    return (c === "readable" || c === void 0) && l.nextTick(be, this), _;
  };
  function be(c) {
    const _ = c._readableState;
    _.readableListening = c.listenerCount("readable") > 0, _.resumeScheduled && _[ue] === !1 ? _.flowing = !0 : c.listenerCount("data") > 0 ? c.resume() : _.readableListening || (_.flowing = null);
  }
  function Ie(c) {
    m("readable nexttick read 0"), c.read(0);
  }
  $.prototype.resume = function() {
    const c = this._readableState;
    return c.flowing || (m("resume"), c.flowing = !c.readableListening, Se(this, c)), c[ue] = !1, this;
  };
  function Se(c, _) {
    _.resumeScheduled || (_.resumeScheduled = !0, l.nextTick(Re, c, _));
  }
  function Re(c, _) {
    m("resume", _.reading), _.reading || c.read(0), _.resumeScheduled = !1, c.emit("resume"), Ee(c), _.flowing && !_.reading && c.read(0);
  }
  $.prototype.pause = function() {
    return m("call pause flowing=%j", this._readableState.flowing), this._readableState.flowing !== !1 && (m("pause"), this._readableState.flowing = !1, this.emit("pause")), this._readableState[ue] = !0, this;
  };
  function Ee(c) {
    const _ = c._readableState;
    for (m("flow", _.flowing); _.flowing && c.read() !== null; ) ;
  }
  $.prototype.wrap = function(c) {
    let _ = !1;
    c.on("data", (re) => {
      !this.push(re) && c.pause && (_ = !0, c.pause());
    }), c.on("end", () => {
      this.push(null);
    }), c.on("error", (re) => {
      g(this, re);
    }), c.on("close", () => {
      this.destroy();
    }), c.on("destroy", () => {
      this.destroy();
    }), this._read = () => {
      _ && c.resume && (_ = !1, c.resume());
    };
    const te = f(c);
    for (let re = 1; re < te.length; re++) {
      const le = te[re];
      this[le] === void 0 && typeof c[le] == "function" && (this[le] = c[le].bind(c));
    }
    return this;
  }, $.prototype[S] = function() {
    return mr(this);
  }, $.prototype.iterator = function(c) {
    return c !== void 0 && se(c, "options"), mr(this, c);
  };
  function mr(c, _) {
    typeof c.read != "function" && (c = $.wrap(c, {
      objectMode: !0
    }));
    const te = $n(c, _);
    return te.stream = c, te;
  }
  async function* $n(c, _) {
    let te = ae;
    function re(ke) {
      this === c ? (te(), te = ae) : te = ke;
    }
    c.on("readable", re);
    let le;
    const Ne = x(
      c,
      {
        writable: !1
      },
      (ke) => {
        le = ke ? G(le, ke) : null, te(), te = ae;
      }
    );
    try {
      for (; ; ) {
        const ke = c.destroyed ? null : c.read();
        if (ke !== null)
          yield ke;
        else {
          if (le)
            throw le;
          if (le === null)
            return;
          await new h(re);
        }
      }
    } catch (ke) {
      throw le = G(le, ke), le;
    } finally {
      (le || (_ == null ? void 0 : _.destroyOnReturn) !== !1) && (le === void 0 || c._readableState.autoDestroy) ? R.destroyer(c, null) : (c.off("readable", re), Ne());
    }
  }
  a($.prototype, {
    readable: {
      __proto__: null,
      get() {
        const c = this._readableState;
        return !!c && c.readable !== !1 && !c.destroyed && !c.errorEmitted && !c.endEmitted;
      },
      set(c) {
        this._readableState && (this._readableState.readable = !!c);
      }
    },
    readableDidRead: {
      __proto__: null,
      enumerable: !1,
      get: function() {
        return this._readableState.dataEmitted;
      }
    },
    readableAborted: {
      __proto__: null,
      enumerable: !1,
      get: function() {
        return !!(this._readableState.readable !== !1 && (this._readableState.destroyed || this._readableState.errored) && !this._readableState.endEmitted);
      }
    },
    readableHighWaterMark: {
      __proto__: null,
      enumerable: !1,
      get: function() {
        return this._readableState.highWaterMark;
      }
    },
    readableBuffer: {
      __proto__: null,
      enumerable: !1,
      get: function() {
        return this._readableState && this._readableState.buffer;
      }
    },
    readableFlowing: {
      __proto__: null,
      enumerable: !1,
      get: function() {
        return this._readableState.flowing;
      },
      set: function(c) {
        this._readableState && (this._readableState.flowing = c);
      }
    },
    readableLength: {
      __proto__: null,
      enumerable: !1,
      get() {
        return this._readableState.length;
      }
    },
    readableObjectMode: {
      __proto__: null,
      enumerable: !1,
      get() {
        return this._readableState ? this._readableState.objectMode : !1;
      }
    },
    readableEncoding: {
      __proto__: null,
      enumerable: !1,
      get() {
        return this._readableState ? this._readableState.encoding : null;
      }
    },
    errored: {
      __proto__: null,
      enumerable: !1,
      get() {
        return this._readableState ? this._readableState.errored : null;
      }
    },
    closed: {
      __proto__: null,
      get() {
        return this._readableState ? this._readableState.closed : !1;
      }
    },
    destroyed: {
      __proto__: null,
      enumerable: !1,
      get() {
        return this._readableState ? this._readableState.destroyed : !1;
      },
      set(c) {
        this._readableState && (this._readableState.destroyed = c);
      }
    },
    readableEnded: {
      __proto__: null,
      enumerable: !1,
      get() {
        return this._readableState ? this._readableState.endEmitted : !1;
      }
    }
  }), a(Y.prototype, {
    // Legacy getter for `pipesCount`.
    pipesCount: {
      __proto__: null,
      get() {
        return this.pipes.length;
      }
    },
    // Legacy property for `paused`.
    paused: {
      __proto__: null,
      get() {
        return this[ue] !== !1;
      },
      set(c) {
        this[ue] = !!c;
      }
    }
  }), $._fromList = xr;
  function xr(c, _) {
    if (_.length === 0) return null;
    let te;
    return _.objectMode ? te = _.buffer.shift() : !c || c >= _.length ? (_.decoder ? te = _.buffer.join("") : _.buffer.length === 1 ? te = _.buffer.first() : te = _.buffer.concat(_.length), _.buffer.clear()) : te = _.buffer.consume(c, _.decoder), te;
  }
  function Lt(c) {
    const _ = c._readableState;
    m("endReadable", _.endEmitted), _.endEmitted || (_.ended = !0, l.nextTick(Un, _, c));
  }
  function Un(c, _) {
    if (m("endReadableNT", c.endEmitted, c.length), !c.errored && !c.closeEmitted && !c.endEmitted && c.length === 0) {
      if (c.endEmitted = !0, _.emit("end"), _.writable && _.allowHalfOpen === !1)
        l.nextTick(qn, _);
      else if (c.autoDestroy) {
        const te = _._writableState;
        (!te || te.autoDestroy && // We don't expect the writable to ever 'finish'
        // if writable is explicitly set to false.
        (te.finished || te.writable === !1)) && _.destroy();
      }
    }
  }
  function qn(c) {
    c.writable && !c.writableEnded && !c.destroyed && c.end();
  }
  $.from = function(c, _) {
    return q($, c, _);
  };
  let Pt;
  function Er() {
    return Pt === void 0 && (Pt = {}), Pt;
  }
  return $.fromWeb = function(c, _) {
    return Er().newStreamReadableFromReadableStream(c, _);
  }, $.toWeb = function(c, _) {
    return Er().newReadableStreamFromStreamReadable(c, _);
  }, $.wrap = function(c, _) {
    var te, re;
    return new $({
      objectMode: (te = (re = c.readableObjectMode) !== null && re !== void 0 ? re : c.objectMode) !== null && te !== void 0 ? te : !0,
      ..._,
      destroy(le, Ne) {
        R.destroyer(c, le), Ne(le);
      }
    }).wrap(c);
  }, rr;
}
var nr, nn;
function gr() {
  if (nn) return nr;
  nn = 1;
  const l = Je(), {
    ArrayPrototypeSlice: e,
    Error: t,
    FunctionPrototypeSymbolHasInstance: r,
    ObjectDefineProperty: s,
    ObjectDefineProperties: a,
    ObjectSetPrototypeOf: f,
    StringPrototypeToLowerCase: o,
    Symbol: h,
    SymbolHasInstance: p
  } = Ae();
  nr = se, se.WritableState = L;
  const { EventEmitter: w } = Tt(), S = yr().Stream, { Buffer: P } = $e(), j = nt(), { addAbortSignal: T } = Nt(), { getHighWaterMark: v, getDefaultHighWaterMark: y } = Bt(), {
    ERR_INVALID_ARG_TYPE: b,
    ERR_METHOD_NOT_IMPLEMENTED: x,
    ERR_MULTIPLE_CALLBACK: m,
    ERR_STREAM_CANNOT_PIPE: B,
    ERR_STREAM_DESTROYED: R,
    ERR_STREAM_ALREADY_FINISHED: z,
    ERR_STREAM_NULL_VALUES: K,
    ERR_STREAM_WRITE_AFTER_END: G,
    ERR_UNKNOWN_ENCODING: fe
  } = Le().codes, { errorOrDestroy: F } = j;
  f(se.prototype, S.prototype), f(se, S);
  function O() {
  }
  const V = h("kOnFinished");
  function L(I, N, C) {
    typeof C != "boolean" && (C = N instanceof De()), this.objectMode = !!(I && I.objectMode), C && (this.objectMode = this.objectMode || !!(I && I.writableObjectMode)), this.highWaterMark = I ? v(this, I, "writableHighWaterMark", C) : y(!1), this.finalCalled = !1, this.needDrain = !1, this.ending = !1, this.ended = !1, this.finished = !1, this.destroyed = !1;
    const ee = !!(I && I.decodeStrings === !1);
    this.decodeStrings = !ee, this.defaultEncoding = I && I.defaultEncoding || "utf8", this.length = 0, this.writing = !1, this.corked = 0, this.sync = !0, this.bufferProcessing = !1, this.onwrite = g.bind(void 0, N), this.writecb = null, this.writelen = 0, this.afterWriteTickInfo = null, ne(this), this.pendingcb = 0, this.constructed = !0, this.prefinished = !1, this.errorEmitted = !1, this.emitClose = !I || I.emitClose !== !1, this.autoDestroy = !I || I.autoDestroy !== !1, this.errored = null, this.closed = !1, this.closeEmitted = !1, this[V] = [];
  }
  function ne(I) {
    I.buffered = [], I.bufferedIndex = 0, I.allBuffers = !0, I.allNoop = !0;
  }
  L.prototype.getBuffer = function() {
    return e(this.buffered, this.bufferedIndex);
  }, s(L.prototype, "bufferedRequestCount", {
    __proto__: null,
    get() {
      return this.buffered.length - this.bufferedIndex;
    }
  });
  function se(I) {
    const N = this instanceof De();
    if (!N && !r(se, this)) return new se(I);
    this._writableState = new L(I, this, N), I && (typeof I.write == "function" && (this._write = I.write), typeof I.writev == "function" && (this._writev = I.writev), typeof I.destroy == "function" && (this._destroy = I.destroy), typeof I.final == "function" && (this._final = I.final), typeof I.construct == "function" && (this._construct = I.construct), I.signal && T(I.signal, this)), S.call(this, I), j.construct(this, () => {
      const C = this._writableState;
      C.writing || oe(this, C), D(this, C);
    });
  }
  s(se, p, {
    __proto__: null,
    value: function(I) {
      return r(this, I) ? !0 : this !== se ? !1 : I && I._writableState instanceof L;
    }
  }), se.prototype.pipe = function() {
    F(this, new B());
  };
  function ue(I, N, C, ee) {
    const X = I._writableState;
    if (typeof C == "function")
      ee = C, C = X.defaultEncoding;
    else {
      if (!C) C = X.defaultEncoding;
      else if (C !== "buffer" && !P.isEncoding(C)) throw new fe(C);
      typeof ee != "function" && (ee = O);
    }
    if (N === null)
      throw new K();
    if (!X.objectMode)
      if (typeof N == "string")
        X.decodeStrings !== !1 && (N = P.from(N, C), C = "buffer");
      else if (N instanceof P)
        C = "buffer";
      else if (S._isUint8Array(N))
        N = S._uint8ArrayToBuffer(N), C = "buffer";
      else
        throw new b("chunk", ["string", "Buffer", "Uint8Array"], N);
    let Z;
    return X.ending ? Z = new G() : X.destroyed && (Z = new R("write")), Z ? (l.nextTick(ee, Z), F(I, Z, !0), Z) : (X.pendingcb++, ye(I, X, N, C, ee));
  }
  se.prototype.write = function(I, N, C) {
    return ue(this, I, N, C) === !0;
  }, se.prototype.cork = function() {
    this._writableState.corked++;
  }, se.prototype.uncork = function() {
    const I = this._writableState;
    I.corked && (I.corked--, I.writing || oe(this, I));
  }, se.prototype.setDefaultEncoding = function(N) {
    if (typeof N == "string" && (N = o(N)), !P.isEncoding(N)) throw new fe(N);
    return this._writableState.defaultEncoding = N, this;
  };
  function ye(I, N, C, ee, X) {
    const Z = N.objectMode ? 1 : C.length;
    N.length += Z;
    const A = N.length < N.highWaterMark;
    return A || (N.needDrain = !0), N.writing || N.corked || N.errored || !N.constructed ? (N.buffered.push({
      chunk: C,
      encoding: ee,
      callback: X
    }), N.allBuffers && ee !== "buffer" && (N.allBuffers = !1), N.allNoop && X !== O && (N.allNoop = !1)) : (N.writelen = Z, N.writecb = X, N.writing = !0, N.sync = !0, I._write(C, ee, N.onwrite), N.sync = !1), A && !N.errored && !N.destroyed;
  }
  function q(I, N, C, ee, X, Z, A) {
    N.writelen = ee, N.writecb = A, N.writing = !0, N.sync = !0, N.destroyed ? N.onwrite(new R("write")) : C ? I._writev(X, N.onwrite) : I._write(X, Z, N.onwrite), N.sync = !1;
  }
  function ae(I, N, C, ee) {
    --N.pendingcb, ee(C), U(N), F(I, C);
  }
  function g(I, N) {
    const C = I._writableState, ee = C.sync, X = C.writecb;
    if (typeof X != "function") {
      F(I, new m());
      return;
    }
    C.writing = !1, C.writecb = null, C.length -= C.writelen, C.writelen = 0, N ? (N.stack, C.errored || (C.errored = N), I._readableState && !I._readableState.errored && (I._readableState.errored = N), ee ? l.nextTick(ae, I, C, N, X) : ae(I, C, N, X)) : (C.buffered.length > C.bufferedIndex && oe(I, C), ee ? C.afterWriteTickInfo !== null && C.afterWriteTickInfo.cb === X ? C.afterWriteTickInfo.count++ : (C.afterWriteTickInfo = {
      count: 1,
      cb: X,
      stream: I,
      state: C
    }, l.nextTick(M, C.afterWriteTickInfo)) : J(I, C, 1, X));
  }
  function M({ stream: I, state: N, count: C, cb: ee }) {
    return N.afterWriteTickInfo = null, J(I, N, C, ee);
  }
  function J(I, N, C, ee) {
    for (!N.ending && !I.destroyed && N.length === 0 && N.needDrain && (N.needDrain = !1, I.emit("drain")); C-- > 0; )
      N.pendingcb--, ee();
    N.destroyed && U(N), D(I, N);
  }
  function U(I) {
    if (I.writing)
      return;
    for (let X = I.bufferedIndex; X < I.buffered.length; ++X) {
      var N;
      const { chunk: Z, callback: A } = I.buffered[X], Q = I.objectMode ? 1 : Z.length;
      I.length -= Q, A(
        (N = I.errored) !== null && N !== void 0 ? N : new R("write")
      );
    }
    const C = I[V].splice(0);
    for (let X = 0; X < C.length; X++) {
      var ee;
      C[X](
        (ee = I.errored) !== null && ee !== void 0 ? ee : new R("end")
      );
    }
    ne(I);
  }
  function oe(I, N) {
    if (N.corked || N.bufferProcessing || N.destroyed || !N.constructed)
      return;
    const { buffered: C, bufferedIndex: ee, objectMode: X } = N, Z = C.length - ee;
    if (!Z)
      return;
    let A = ee;
    if (N.bufferProcessing = !0, Z > 1 && I._writev) {
      N.pendingcb -= Z - 1;
      const Q = N.allNoop ? O : ($) => {
        for (let me = A; me < C.length; ++me)
          C[me].callback($);
      }, Y = N.allNoop && A === 0 ? C : e(C, A);
      Y.allBuffers = N.allBuffers, q(I, N, !0, N.length, Y, "", Q), ne(N);
    } else {
      do {
        const { chunk: Q, encoding: Y, callback: $ } = C[A];
        C[A++] = null;
        const me = X ? 1 : Q.length;
        q(I, N, !1, me, Q, Y, $);
      } while (A < C.length && !N.writing);
      A === C.length ? ne(N) : A > 256 ? (C.splice(0, A), N.bufferedIndex = 0) : N.bufferedIndex = A;
    }
    N.bufferProcessing = !1;
  }
  se.prototype._write = function(I, N, C) {
    if (this._writev)
      this._writev(
        [
          {
            chunk: I,
            encoding: N
          }
        ],
        C
      );
    else
      throw new x("_write()");
  }, se.prototype._writev = null, se.prototype.end = function(I, N, C) {
    const ee = this._writableState;
    typeof I == "function" ? (C = I, I = null, N = null) : typeof N == "function" && (C = N, N = null);
    let X;
    if (I != null) {
      const Z = ue(this, I, N);
      Z instanceof t && (X = Z);
    }
    return ee.corked && (ee.corked = 1, this.uncork()), X || (!ee.errored && !ee.ending ? (ee.ending = !0, D(this, ee, !0), ee.ended = !0) : ee.finished ? X = new z("end") : ee.destroyed && (X = new R("end"))), typeof C == "function" && (X || ee.finished ? l.nextTick(C, X) : ee[V].push(C)), this;
  };
  function ce(I) {
    return I.ending && !I.destroyed && I.constructed && I.length === 0 && !I.errored && I.buffered.length === 0 && !I.finished && !I.writing && !I.errorEmitted && !I.closeEmitted;
  }
  function ge(I, N) {
    let C = !1;
    function ee(X) {
      if (C) {
        F(I, X ?? m());
        return;
      }
      if (C = !0, N.pendingcb--, X) {
        const Z = N[V].splice(0);
        for (let A = 0; A < Z.length; A++)
          Z[A](X);
        F(I, X, N.sync);
      } else ce(N) && (N.prefinished = !0, I.emit("prefinish"), N.pendingcb++, l.nextTick(H, I, N));
    }
    N.sync = !0, N.pendingcb++;
    try {
      I._final(ee);
    } catch (X) {
      ee(X);
    }
    N.sync = !1;
  }
  function pe(I, N) {
    !N.prefinished && !N.finalCalled && (typeof I._final == "function" && !N.destroyed ? (N.finalCalled = !0, ge(I, N)) : (N.prefinished = !0, I.emit("prefinish")));
  }
  function D(I, N, C) {
    ce(N) && (pe(I, N), N.pendingcb === 0 && (C ? (N.pendingcb++, l.nextTick(
      (ee, X) => {
        ce(X) ? H(ee, X) : X.pendingcb--;
      },
      I,
      N
    )) : ce(N) && (N.pendingcb++, H(I, N))));
  }
  function H(I, N) {
    N.pendingcb--, N.finished = !0;
    const C = N[V].splice(0);
    for (let ee = 0; ee < C.length; ee++)
      C[ee]();
    if (I.emit("finish"), N.autoDestroy) {
      const ee = I._readableState;
      (!ee || ee.autoDestroy && // We don't expect the readable to ever 'end'
      // if readable is explicitly set to false.
      (ee.endEmitted || ee.readable === !1)) && I.destroy();
    }
  }
  a(se.prototype, {
    closed: {
      __proto__: null,
      get() {
        return this._writableState ? this._writableState.closed : !1;
      }
    },
    destroyed: {
      __proto__: null,
      get() {
        return this._writableState ? this._writableState.destroyed : !1;
      },
      set(I) {
        this._writableState && (this._writableState.destroyed = I);
      }
    },
    writable: {
      __proto__: null,
      get() {
        const I = this._writableState;
        return !!I && I.writable !== !1 && !I.destroyed && !I.errored && !I.ending && !I.ended;
      },
      set(I) {
        this._writableState && (this._writableState.writable = !!I);
      }
    },
    writableFinished: {
      __proto__: null,
      get() {
        return this._writableState ? this._writableState.finished : !1;
      }
    },
    writableObjectMode: {
      __proto__: null,
      get() {
        return this._writableState ? this._writableState.objectMode : !1;
      }
    },
    writableBuffer: {
      __proto__: null,
      get() {
        return this._writableState && this._writableState.getBuffer();
      }
    },
    writableEnded: {
      __proto__: null,
      get() {
        return this._writableState ? this._writableState.ending : !1;
      }
    },
    writableNeedDrain: {
      __proto__: null,
      get() {
        const I = this._writableState;
        return I ? !I.destroyed && !I.ending && I.needDrain : !1;
      }
    },
    writableHighWaterMark: {
      __proto__: null,
      get() {
        return this._writableState && this._writableState.highWaterMark;
      }
    },
    writableCorked: {
      __proto__: null,
      get() {
        return this._writableState ? this._writableState.corked : 0;
      }
    },
    writableLength: {
      __proto__: null,
      get() {
        return this._writableState && this._writableState.length;
      }
    },
    errored: {
      __proto__: null,
      enumerable: !1,
      get() {
        return this._writableState ? this._writableState.errored : null;
      }
    },
    writableAborted: {
      __proto__: null,
      enumerable: !1,
      get: function() {
        return !!(this._writableState.writable !== !1 && (this._writableState.destroyed || this._writableState.errored) && !this._writableState.finished);
      }
    }
  });
  const ie = j.destroy;
  se.prototype.destroy = function(I, N) {
    const C = this._writableState;
    return !C.destroyed && (C.bufferedIndex < C.buffered.length || C[V].length) && l.nextTick(U, C), ie.call(this, I, N), this;
  }, se.prototype._undestroy = j.undestroy, se.prototype._destroy = function(I, N) {
    N(I);
  }, se.prototype[w.captureRejectionSymbol] = function(I) {
    this.destroy(I);
  };
  let he;
  function de() {
    return he === void 0 && (he = {}), he;
  }
  return se.fromWeb = function(I, N) {
    return de().newStreamWritableFromWritableStream(I, N);
  }, se.toWeb = function(I) {
    return de().newWritableStreamFromStreamWritable(I);
  }, nr;
}
var ir, sn;
function _i() {
  if (sn) return ir;
  sn = 1;
  const l = Je(), e = $e(), {
    isReadable: t,
    isWritable: r,
    isIterable: s,
    isNodeStream: a,
    isReadableNodeStream: f,
    isWritableNodeStream: o,
    isDuplexNodeStream: h,
    isReadableStream: p,
    isWritableStream: w
  } = Ue(), S = ze(), {
    AbortError: P,
    codes: { ERR_INVALID_ARG_TYPE: j, ERR_INVALID_RETURN_VALUE: T }
  } = Le(), { destroyer: v } = nt(), y = De(), b = jt(), x = gr(), { createDeferredPromise: m } = Fe(), B = Nn(), R = globalThis.Blob || e.Blob, z = typeof R < "u" ? function(L) {
    return L instanceof R;
  } : function(L) {
    return !1;
  }, K = globalThis.AbortController || pt().AbortController, { FunctionPrototypeCall: G } = Ae();
  class fe extends y {
    constructor(L) {
      super(L), (L == null ? void 0 : L.readable) === !1 && (this._readableState.readable = !1, this._readableState.ended = !0, this._readableState.endEmitted = !0), (L == null ? void 0 : L.writable) === !1 && (this._writableState.writable = !1, this._writableState.ending = !0, this._writableState.ended = !0, this._writableState.finished = !0);
    }
  }
  ir = function V(L, ne) {
    if (h(L))
      return L;
    if (f(L))
      return O({
        readable: L
      });
    if (o(L))
      return O({
        writable: L
      });
    if (a(L))
      return O({
        writable: !1,
        readable: !1
      });
    if (p(L))
      return O({
        readable: b.fromWeb(L)
      });
    if (w(L))
      return O({
        writable: x.fromWeb(L)
      });
    if (typeof L == "function") {
      const { value: ue, write: ye, final: q, destroy: ae } = F(L);
      if (s(ue))
        return B(fe, ue, {
          // TODO (ronag): highWaterMark?
          objectMode: !0,
          write: ye,
          final: q,
          destroy: ae
        });
      const g = ue == null ? void 0 : ue.then;
      if (typeof g == "function") {
        let M;
        const J = G(
          g,
          ue,
          (U) => {
            if (U != null)
              throw new T("nully", "body", U);
          },
          (U) => {
            v(M, U);
          }
        );
        return M = new fe({
          // TODO (ronag): highWaterMark?
          objectMode: !0,
          readable: !1,
          write: ye,
          final(U) {
            q(async () => {
              try {
                await J, l.nextTick(U, null);
              } catch (oe) {
                l.nextTick(U, oe);
              }
            });
          },
          destroy: ae
        });
      }
      throw new T("Iterable, AsyncIterable or AsyncFunction", ne, ue);
    }
    if (z(L))
      return V(L.arrayBuffer());
    if (s(L))
      return B(fe, L, {
        // TODO (ronag): highWaterMark?
        objectMode: !0,
        writable: !1
      });
    if (p(L == null ? void 0 : L.readable) && w(L == null ? void 0 : L.writable))
      return fe.fromWeb(L);
    if (typeof (L == null ? void 0 : L.writable) == "object" || typeof (L == null ? void 0 : L.readable) == "object") {
      const ue = L != null && L.readable ? f(L == null ? void 0 : L.readable) ? L == null ? void 0 : L.readable : V(L.readable) : void 0, ye = L != null && L.writable ? o(L == null ? void 0 : L.writable) ? L == null ? void 0 : L.writable : V(L.writable) : void 0;
      return O({
        readable: ue,
        writable: ye
      });
    }
    const se = L == null ? void 0 : L.then;
    if (typeof se == "function") {
      let ue;
      return G(
        se,
        L,
        (ye) => {
          ye != null && ue.push(ye), ue.push(null);
        },
        (ye) => {
          v(ue, ye);
        }
      ), ue = new fe({
        objectMode: !0,
        writable: !1,
        read() {
        }
      });
    }
    throw new j(
      ne,
      [
        "Blob",
        "ReadableStream",
        "WritableStream",
        "Stream",
        "Iterable",
        "AsyncIterable",
        "Function",
        "{ readable, writable } pair",
        "Promise"
      ],
      L
    );
  };
  function F(V) {
    let { promise: L, resolve: ne } = m();
    const se = new K(), ue = se.signal;
    return {
      value: V(
        (async function* () {
          for (; ; ) {
            const q = L;
            L = null;
            const { chunk: ae, done: g, cb: M } = await q;
            if (l.nextTick(M), g) return;
            if (ue.aborted)
              throw new P(void 0, {
                cause: ue.reason
              });
            ({ promise: L, resolve: ne } = m()), yield ae;
          }
        })(),
        {
          signal: ue
        }
      ),
      write(q, ae, g) {
        const M = ne;
        ne = null, M({
          chunk: q,
          done: !1,
          cb: g
        });
      },
      final(q) {
        const ae = ne;
        ne = null, ae({
          done: !0,
          cb: q
        });
      },
      destroy(q, ae) {
        se.abort(), ae(q);
      }
    };
  }
  function O(V) {
    const L = V.readable && typeof V.readable.read != "function" ? b.wrap(V.readable) : V.readable, ne = V.writable;
    let se = !!t(L), ue = !!r(ne), ye, q, ae, g, M;
    function J(U) {
      const oe = g;
      g = null, oe ? oe(U) : U && M.destroy(U);
    }
    return M = new fe({
      // TODO (ronag): highWaterMark?
      readableObjectMode: !!(L != null && L.readableObjectMode),
      writableObjectMode: !!(ne != null && ne.writableObjectMode),
      readable: se,
      writable: ue
    }), ue && (S(ne, (U) => {
      ue = !1, U && v(L, U), J(U);
    }), M._write = function(U, oe, ce) {
      ne.write(U, oe) ? ce() : ye = ce;
    }, M._final = function(U) {
      ne.end(), q = U;
    }, ne.on("drain", function() {
      if (ye) {
        const U = ye;
        ye = null, U();
      }
    }), ne.on("finish", function() {
      if (q) {
        const U = q;
        q = null, U();
      }
    })), se && (S(L, (U) => {
      se = !1, U && v(L, U), J(U);
    }), L.on("readable", function() {
      if (ae) {
        const U = ae;
        ae = null, U();
      }
    }), L.on("end", function() {
      M.push(null);
    }), M._read = function() {
      for (; ; ) {
        const U = L.read();
        if (U === null) {
          ae = M._read;
          return;
        }
        if (!M.push(U))
          return;
      }
    }), M._destroy = function(U, oe) {
      !U && g !== null && (U = new P()), ae = null, ye = null, q = null, g === null ? oe(U) : (g = oe, v(ne, U), v(L, U));
    }, M;
  }
  return ir;
}
var sr, on;
function De() {
  if (on) return sr;
  on = 1;
  const {
    ObjectDefineProperties: l,
    ObjectGetOwnPropertyDescriptor: e,
    ObjectKeys: t,
    ObjectSetPrototypeOf: r
  } = Ae();
  sr = f;
  const s = jt(), a = gr();
  r(f.prototype, s.prototype), r(f, s);
  {
    const w = t(a.prototype);
    for (let S = 0; S < w.length; S++) {
      const P = w[S];
      f.prototype[P] || (f.prototype[P] = a.prototype[P]);
    }
  }
  function f(w) {
    if (!(this instanceof f)) return new f(w);
    s.call(this, w), a.call(this, w), w ? (this.allowHalfOpen = w.allowHalfOpen !== !1, w.readable === !1 && (this._readableState.readable = !1, this._readableState.ended = !0, this._readableState.endEmitted = !0), w.writable === !1 && (this._writableState.writable = !1, this._writableState.ending = !0, this._writableState.ended = !0, this._writableState.finished = !0)) : this.allowHalfOpen = !0;
  }
  l(f.prototype, {
    writable: {
      __proto__: null,
      ...e(a.prototype, "writable")
    },
    writableHighWaterMark: {
      __proto__: null,
      ...e(a.prototype, "writableHighWaterMark")
    },
    writableObjectMode: {
      __proto__: null,
      ...e(a.prototype, "writableObjectMode")
    },
    writableBuffer: {
      __proto__: null,
      ...e(a.prototype, "writableBuffer")
    },
    writableLength: {
      __proto__: null,
      ...e(a.prototype, "writableLength")
    },
    writableFinished: {
      __proto__: null,
      ...e(a.prototype, "writableFinished")
    },
    writableCorked: {
      __proto__: null,
      ...e(a.prototype, "writableCorked")
    },
    writableEnded: {
      __proto__: null,
      ...e(a.prototype, "writableEnded")
    },
    writableNeedDrain: {
      __proto__: null,
      ...e(a.prototype, "writableNeedDrain")
    },
    destroyed: {
      __proto__: null,
      get() {
        return this._readableState === void 0 || this._writableState === void 0 ? !1 : this._readableState.destroyed && this._writableState.destroyed;
      },
      set(w) {
        this._readableState && this._writableState && (this._readableState.destroyed = w, this._writableState.destroyed = w);
      }
    }
  });
  let o;
  function h() {
    return o === void 0 && (o = {}), o;
  }
  f.fromWeb = function(w, S) {
    return h().newStreamDuplexFromReadableWritablePair(w, S);
  }, f.toWeb = function(w) {
    return h().newReadableWritablePairFromDuplex(w);
  };
  let p;
  return f.from = function(w) {
    return p || (p = _i()), p(w, "body");
  }, sr;
}
var or, an;
function Bn() {
  if (an) return or;
  an = 1;
  const { ObjectSetPrototypeOf: l, Symbol: e } = Ae();
  or = f;
  const { ERR_METHOD_NOT_IMPLEMENTED: t } = Le().codes, r = De(), { getHighWaterMark: s } = Bt();
  l(f.prototype, r.prototype), l(f, r);
  const a = e("kCallback");
  function f(p) {
    if (!(this instanceof f)) return new f(p);
    const w = p ? s(this, p, "readableHighWaterMark", !0) : null;
    w === 0 && (p = {
      ...p,
      highWaterMark: null,
      readableHighWaterMark: w,
      // TODO (ronag): 0 is not optimal since we have
      // a "bug" where we check needDrain before calling _write and not after.
      // Refs: https://github.com/nodejs/node/pull/32887
      // Refs: https://github.com/nodejs/node/pull/35941
      writableHighWaterMark: p.writableHighWaterMark || 0
    }), r.call(this, p), this._readableState.sync = !1, this[a] = null, p && (typeof p.transform == "function" && (this._transform = p.transform), typeof p.flush == "function" && (this._flush = p.flush)), this.on("prefinish", h);
  }
  function o(p) {
    typeof this._flush == "function" && !this.destroyed ? this._flush((w, S) => {
      if (w) {
        p ? p(w) : this.destroy(w);
        return;
      }
      S != null && this.push(S), this.push(null), p && p();
    }) : (this.push(null), p && p());
  }
  function h() {
    this._final !== o && o.call(this);
  }
  return f.prototype._final = o, f.prototype._transform = function(p, w, S) {
    throw new t("_transform()");
  }, f.prototype._write = function(p, w, S) {
    const P = this._readableState, j = this._writableState, T = P.length;
    this._transform(p, w, (v, y) => {
      if (v) {
        S(v);
        return;
      }
      y != null && this.push(y), j.ended || // Backwards compat.
      T === P.length || // Backwards compat.
      P.length < P.highWaterMark ? S() : this[a] = S;
    });
  }, f.prototype._read = function() {
    if (this[a]) {
      const p = this[a];
      this[a] = null, p();
    }
  }, or;
}
var ar, ln;
function jn() {
  if (ln) return ar;
  ln = 1;
  const { ObjectSetPrototypeOf: l } = Ae();
  ar = t;
  const e = Bn();
  l(t.prototype, e.prototype), l(t, e);
  function t(r) {
    if (!(this instanceof t)) return new t(r);
    e.call(this, r);
  }
  return t.prototype._transform = function(r, s, a) {
    a(null, r);
  }, ar;
}
var lr, un;
function wr() {
  if (un) return lr;
  un = 1;
  const l = Je(), { ArrayIsArray: e, Promise: t, SymbolAsyncIterator: r, SymbolDispose: s } = Ae(), a = ze(), { once: f } = Fe(), o = nt(), h = De(), {
    aggregateTwoErrors: p,
    codes: {
      ERR_INVALID_ARG_TYPE: w,
      ERR_INVALID_RETURN_VALUE: S,
      ERR_MISSING_ARGS: P,
      ERR_STREAM_DESTROYED: j,
      ERR_STREAM_PREMATURE_CLOSE: T
    },
    AbortError: v
  } = Le(), { validateFunction: y, validateAbortSignal: b } = _t(), {
    isIterable: x,
    isReadable: m,
    isReadableNodeStream: B,
    isNodeStream: R,
    isTransformStream: z,
    isWebStream: K,
    isReadableStream: G,
    isReadableFinished: fe
  } = Ue(), F = globalThis.AbortController || pt().AbortController;
  let O, V, L;
  function ne(U, oe, ce) {
    let ge = !1;
    U.on("close", () => {
      ge = !0;
    });
    const pe = a(
      U,
      {
        readable: oe,
        writable: ce
      },
      (D) => {
        ge = !D;
      }
    );
    return {
      destroy: (D) => {
        ge || (ge = !0, o.destroyer(U, D || new j("pipe")));
      },
      cleanup: pe
    };
  }
  function se(U) {
    return y(U[U.length - 1], "streams[stream.length - 1]"), U.pop();
  }
  function ue(U) {
    if (x(U))
      return U;
    if (B(U))
      return ye(U);
    throw new w("val", ["Readable", "Iterable", "AsyncIterable"], U);
  }
  async function* ye(U) {
    V || (V = jt()), yield* V.prototype[r].call(U);
  }
  async function q(U, oe, ce, { end: ge }) {
    let pe, D = null;
    const H = (de) => {
      if (de && (pe = de), D) {
        const I = D;
        D = null, I();
      }
    }, ie = () => new t((de, I) => {
      pe ? I(pe) : D = () => {
        pe ? I(pe) : de();
      };
    });
    oe.on("drain", H);
    const he = a(
      oe,
      {
        readable: !1
      },
      H
    );
    try {
      oe.writableNeedDrain && await ie();
      for await (const de of U)
        oe.write(de) || await ie();
      ge && (oe.end(), await ie()), ce();
    } catch (de) {
      ce(pe !== de ? p(pe, de) : de);
    } finally {
      he(), oe.off("drain", H);
    }
  }
  async function ae(U, oe, ce, { end: ge }) {
    z(oe) && (oe = oe.writable);
    const pe = oe.getWriter();
    try {
      for await (const D of U)
        await pe.ready, pe.write(D).catch(() => {
        });
      await pe.ready, ge && await pe.close(), ce();
    } catch (D) {
      try {
        await pe.abort(D), ce(D);
      } catch (H) {
        ce(H);
      }
    }
  }
  function g(...U) {
    return M(U, f(se(U)));
  }
  function M(U, oe, ce) {
    if (U.length === 1 && e(U[0]) && (U = U[0]), U.length < 2)
      throw new P("streams");
    const ge = new F(), pe = ge.signal, D = ce == null ? void 0 : ce.signal, H = [];
    b(D, "options.signal");
    function ie() {
      X(new v());
    }
    L = L || Fe().addAbortListener;
    let he;
    D && (he = L(D, ie));
    let de, I;
    const N = [];
    let C = 0;
    function ee(Y) {
      X(Y, --C === 0);
    }
    function X(Y, $) {
      var me;
      if (Y && (!de || de.code === "ERR_STREAM_PREMATURE_CLOSE") && (de = Y), !(!de && !$)) {
        for (; N.length; )
          N.shift()(de);
        (me = he) === null || me === void 0 || me[s](), ge.abort(), $ && (de || H.forEach((Te) => Te()), l.nextTick(oe, de, I));
      }
    }
    let Z;
    for (let Y = 0; Y < U.length; Y++) {
      const $ = U[Y], me = Y < U.length - 1, Te = Y > 0, we = me || (ce == null ? void 0 : ce.end) !== !1, je = Y === U.length - 1;
      if (R($)) {
        let u = function(n) {
          n && n.name !== "AbortError" && n.code !== "ERR_STREAM_PREMATURE_CLOSE" && ee(n);
        };
        if (we) {
          const { destroy: n, cleanup: i } = ne($, me, Te);
          N.push(n), m($) && je && H.push(i);
        }
        $.on("error", u), m($) && je && H.push(() => {
          $.removeListener("error", u);
        });
      }
      if (Y === 0)
        if (typeof $ == "function") {
          if (Z = $({
            signal: pe
          }), !x(Z))
            throw new S("Iterable, AsyncIterable or Stream", "source", Z);
        } else x($) || B($) || z($) ? Z = $ : Z = h.from($);
      else if (typeof $ == "function") {
        if (z(Z)) {
          var A;
          Z = ue((A = Z) === null || A === void 0 ? void 0 : A.readable);
        } else
          Z = ue(Z);
        if (Z = $(Z, {
          signal: pe
        }), me) {
          if (!x(Z, !0))
            throw new S("AsyncIterable", `transform[${Y - 1}]`, Z);
        } else {
          var Q;
          O || (O = jn());
          const u = new O({
            objectMode: !0
          }), n = (Q = Z) === null || Q === void 0 ? void 0 : Q.then;
          if (typeof n == "function")
            C++, n.call(
              Z,
              (E) => {
                I = E, E != null && u.write(E), we && u.end(), l.nextTick(ee);
              },
              (E) => {
                u.destroy(E), l.nextTick(ee, E);
              }
            );
          else if (x(Z, !0))
            C++, q(Z, u, ee, {
              end: we
            });
          else if (G(Z) || z(Z)) {
            const E = Z.readable || Z;
            C++, q(E, u, ee, {
              end: we
            });
          } else
            throw new S("AsyncIterable or Promise", "destination", Z);
          Z = u;
          const { destroy: i, cleanup: d } = ne(Z, !1, !0);
          N.push(i), je && H.push(d);
        }
      } else if (R($)) {
        if (B(Z)) {
          C += 2;
          const u = J(Z, $, ee, {
            end: we
          });
          m($) && je && H.push(u);
        } else if (z(Z) || G(Z)) {
          const u = Z.readable || Z;
          C++, q(u, $, ee, {
            end: we
          });
        } else if (x(Z))
          C++, q(Z, $, ee, {
            end: we
          });
        else
          throw new w(
            "val",
            ["Readable", "Iterable", "AsyncIterable", "ReadableStream", "TransformStream"],
            Z
          );
        Z = $;
      } else if (K($)) {
        if (B(Z))
          C++, ae(ue(Z), $, ee, {
            end: we
          });
        else if (G(Z) || x(Z))
          C++, ae(Z, $, ee, {
            end: we
          });
        else if (z(Z))
          C++, ae(Z.readable, $, ee, {
            end: we
          });
        else
          throw new w(
            "val",
            ["Readable", "Iterable", "AsyncIterable", "ReadableStream", "TransformStream"],
            Z
          );
        Z = $;
      } else
        Z = h.from($);
    }
    return (pe != null && pe.aborted || D != null && D.aborted) && l.nextTick(ie), Z;
  }
  function J(U, oe, ce, { end: ge }) {
    let pe = !1;
    if (oe.on("close", () => {
      pe || ce(new T());
    }), U.pipe(oe, {
      end: !1
    }), ge) {
      let D = function() {
        pe = !0, oe.end();
      };
      fe(U) ? l.nextTick(D) : U.once("end", D);
    } else
      ce();
    return a(
      U,
      {
        readable: !0,
        writable: !1
      },
      (D) => {
        const H = U._readableState;
        D && D.code === "ERR_STREAM_PREMATURE_CLOSE" && H && H.ended && !H.errored && !H.errorEmitted ? U.once("end", ce).once("error", ce) : ce(D);
      }
    ), a(
      oe,
      {
        readable: !1,
        writable: !0
      },
      ce
    );
  }
  return lr = {
    pipelineImpl: M,
    pipeline: g
  }, lr;
}
var ur, fn;
function Ln() {
  if (fn) return ur;
  fn = 1;
  const { pipeline: l } = wr(), e = De(), { destroyer: t } = nt(), {
    isNodeStream: r,
    isReadable: s,
    isWritable: a,
    isWebStream: f,
    isTransformStream: o,
    isWritableStream: h,
    isReadableStream: p
  } = Ue(), {
    AbortError: w,
    codes: { ERR_INVALID_ARG_VALUE: S, ERR_MISSING_ARGS: P }
  } = Le(), j = ze();
  return ur = function(...v) {
    if (v.length === 0)
      throw new P("streams");
    if (v.length === 1)
      return e.from(v[0]);
    const y = [...v];
    if (typeof v[0] == "function" && (v[0] = e.from(v[0])), typeof v[v.length - 1] == "function") {
      const O = v.length - 1;
      v[O] = e.from(v[O]);
    }
    for (let O = 0; O < v.length; ++O)
      if (!(!r(v[O]) && !f(v[O]))) {
        if (O < v.length - 1 && !(s(v[O]) || p(v[O]) || o(v[O])))
          throw new S(`streams[${O}]`, y[O], "must be readable");
        if (O > 0 && !(a(v[O]) || h(v[O]) || o(v[O])))
          throw new S(`streams[${O}]`, y[O], "must be writable");
      }
    let b, x, m, B, R;
    function z(O) {
      const V = B;
      B = null, V ? V(O) : O ? R.destroy(O) : !F && !fe && R.destroy();
    }
    const K = v[0], G = l(v, z), fe = !!(a(K) || h(K) || o(K)), F = !!(s(G) || p(G) || o(G));
    if (R = new e({
      // TODO (ronag): highWaterMark?
      writableObjectMode: !!(K != null && K.writableObjectMode),
      readableObjectMode: !!(G != null && G.readableObjectMode),
      writable: fe,
      readable: F
    }), fe) {
      if (r(K))
        R._write = function(V, L, ne) {
          K.write(V, L) ? ne() : b = ne;
        }, R._final = function(V) {
          K.end(), x = V;
        }, K.on("drain", function() {
          if (b) {
            const V = b;
            b = null, V();
          }
        });
      else if (f(K)) {
        const L = (o(K) ? K.writable : K).getWriter();
        R._write = async function(ne, se, ue) {
          try {
            await L.ready, L.write(ne).catch(() => {
            }), ue();
          } catch (ye) {
            ue(ye);
          }
        }, R._final = async function(ne) {
          try {
            await L.ready, L.close().catch(() => {
            }), x = ne;
          } catch (se) {
            ne(se);
          }
        };
      }
      const O = o(G) ? G.readable : G;
      j(O, () => {
        if (x) {
          const V = x;
          x = null, V();
        }
      });
    }
    if (F) {
      if (r(G))
        G.on("readable", function() {
          if (m) {
            const O = m;
            m = null, O();
          }
        }), G.on("end", function() {
          R.push(null);
        }), R._read = function() {
          for (; ; ) {
            const O = G.read();
            if (O === null) {
              m = R._read;
              return;
            }
            if (!R.push(O))
              return;
          }
        };
      else if (f(G)) {
        const V = (o(G) ? G.readable : G).getReader();
        R._read = async function() {
          for (; ; )
            try {
              const { value: L, done: ne } = await V.read();
              if (!R.push(L))
                return;
              if (ne) {
                R.push(null);
                return;
              }
            } catch {
              return;
            }
        };
      }
    }
    return R._destroy = function(O, V) {
      !O && B !== null && (O = new w()), m = null, b = null, x = null, B === null ? V(O) : (B = V, r(G) && t(G, O));
    }, R;
  }, ur;
}
var cn;
function bi() {
  if (cn) return xt;
  cn = 1;
  const l = globalThis.AbortController || pt().AbortController, {
    codes: { ERR_INVALID_ARG_VALUE: e, ERR_INVALID_ARG_TYPE: t, ERR_MISSING_ARGS: r, ERR_OUT_OF_RANGE: s },
    AbortError: a
  } = Le(), { validateAbortSignal: f, validateInteger: o, validateObject: h } = _t(), p = Ae().Symbol("kWeak"), w = Ae().Symbol("kResistStopPropagation"), { finished: S } = ze(), P = Ln(), { addAbortSignalNoValidate: j } = Nt(), { isWritable: T, isNodeStream: v } = Ue(), { deprecate: y } = Fe(), {
    ArrayPrototypePush: b,
    Boolean: x,
    MathFloor: m,
    Number: B,
    NumberIsNaN: R,
    Promise: z,
    PromiseReject: K,
    PromiseResolve: G,
    PromisePrototypeThen: fe,
    Symbol: F
  } = Ae(), O = F("kEmpty"), V = F("kEof");
  function L(D, H) {
    if (H != null && h(H, "options"), (H == null ? void 0 : H.signal) != null && f(H.signal, "options.signal"), v(D) && !T(D))
      throw new e("stream", D, "must be writable");
    const ie = P(this, D);
    return H != null && H.signal && j(H.signal, ie), ie;
  }
  function ne(D, H) {
    if (typeof D != "function")
      throw new t("fn", ["Function", "AsyncFunction"], D);
    H != null && h(H, "options"), (H == null ? void 0 : H.signal) != null && f(H.signal, "options.signal");
    let ie = 1;
    (H == null ? void 0 : H.concurrency) != null && (ie = m(H.concurrency));
    let he = ie - 1;
    return (H == null ? void 0 : H.highWaterMark) != null && (he = m(H.highWaterMark)), o(ie, "options.concurrency", 1), o(he, "options.highWaterMark", 0), he += ie, (async function* () {
      const I = Fe().AbortSignalAny(
        [H == null ? void 0 : H.signal].filter(x)
      ), N = this, C = [], ee = {
        signal: I
      };
      let X, Z, A = !1, Q = 0;
      function Y() {
        A = !0, $();
      }
      function $() {
        Q -= 1, me();
      }
      function me() {
        Z && !A && Q < ie && C.length < he && (Z(), Z = null);
      }
      async function Te() {
        try {
          for await (let we of N) {
            if (A)
              return;
            if (I.aborted)
              throw new a();
            try {
              if (we = D(we, ee), we === O)
                continue;
              we = G(we);
            } catch (je) {
              we = K(je);
            }
            Q += 1, fe(we, $, Y), C.push(we), X && (X(), X = null), !A && (C.length >= he || Q >= ie) && await new z((je) => {
              Z = je;
            });
          }
          C.push(V);
        } catch (we) {
          const je = K(we);
          fe(je, $, Y), C.push(je);
        } finally {
          A = !0, X && (X(), X = null);
        }
      }
      Te();
      try {
        for (; ; ) {
          for (; C.length > 0; ) {
            const we = await C[0];
            if (we === V)
              return;
            if (I.aborted)
              throw new a();
            we !== O && (yield we), C.shift(), me();
          }
          await new z((we) => {
            X = we;
          });
        }
      } finally {
        A = !0, Z && (Z(), Z = null);
      }
    }).call(this);
  }
  function se(D = void 0) {
    return D != null && h(D, "options"), (D == null ? void 0 : D.signal) != null && f(D.signal, "options.signal"), (async function* () {
      let ie = 0;
      for await (const de of this) {
        var he;
        if (D != null && (he = D.signal) !== null && he !== void 0 && he.aborted)
          throw new a({
            cause: D.signal.reason
          });
        yield [ie++, de];
      }
    }).call(this);
  }
  async function ue(D, H = void 0) {
    for await (const ie of g.call(this, D, H))
      return !0;
    return !1;
  }
  async function ye(D, H = void 0) {
    if (typeof D != "function")
      throw new t("fn", ["Function", "AsyncFunction"], D);
    return !await ue.call(
      this,
      async (...ie) => !await D(...ie),
      H
    );
  }
  async function q(D, H) {
    for await (const ie of g.call(this, D, H))
      return ie;
  }
  async function ae(D, H) {
    if (typeof D != "function")
      throw new t("fn", ["Function", "AsyncFunction"], D);
    async function ie(he, de) {
      return await D(he, de), O;
    }
    for await (const he of ne.call(this, ie, H)) ;
  }
  function g(D, H) {
    if (typeof D != "function")
      throw new t("fn", ["Function", "AsyncFunction"], D);
    async function ie(he, de) {
      return await D(he, de) ? he : O;
    }
    return ne.call(this, ie, H);
  }
  class M extends r {
    constructor() {
      super("reduce"), this.message = "Reduce of an empty stream requires an initial value";
    }
  }
  async function J(D, H, ie) {
    var he;
    if (typeof D != "function")
      throw new t("reducer", ["Function", "AsyncFunction"], D);
    ie != null && h(ie, "options"), (ie == null ? void 0 : ie.signal) != null && f(ie.signal, "options.signal");
    let de = arguments.length > 1;
    if (ie != null && (he = ie.signal) !== null && he !== void 0 && he.aborted) {
      const X = new a(void 0, {
        cause: ie.signal.reason
      });
      throw this.once("error", () => {
      }), await S(this.destroy(X)), X;
    }
    const I = new l(), N = I.signal;
    if (ie != null && ie.signal) {
      const X = {
        once: !0,
        [p]: this,
        [w]: !0
      };
      ie.signal.addEventListener("abort", () => I.abort(), X);
    }
    let C = !1;
    try {
      for await (const X of this) {
        var ee;
        if (C = !0, ie != null && (ee = ie.signal) !== null && ee !== void 0 && ee.aborted)
          throw new a();
        de ? H = await D(H, X, {
          signal: N
        }) : (H = X, de = !0);
      }
      if (!C && !de)
        throw new M();
    } finally {
      I.abort();
    }
    return H;
  }
  async function U(D) {
    D != null && h(D, "options"), (D == null ? void 0 : D.signal) != null && f(D.signal, "options.signal");
    const H = [];
    for await (const he of this) {
      var ie;
      if (D != null && (ie = D.signal) !== null && ie !== void 0 && ie.aborted)
        throw new a(void 0, {
          cause: D.signal.reason
        });
      b(H, he);
    }
    return H;
  }
  function oe(D, H) {
    const ie = ne.call(this, D, H);
    return (async function* () {
      for await (const de of ie)
        yield* de;
    }).call(this);
  }
  function ce(D) {
    if (D = B(D), R(D))
      return 0;
    if (D < 0)
      throw new s("number", ">= 0", D);
    return D;
  }
  function ge(D, H = void 0) {
    return H != null && h(H, "options"), (H == null ? void 0 : H.signal) != null && f(H.signal, "options.signal"), D = ce(D), (async function* () {
      var he;
      if (H != null && (he = H.signal) !== null && he !== void 0 && he.aborted)
        throw new a();
      for await (const I of this) {
        var de;
        if (H != null && (de = H.signal) !== null && de !== void 0 && de.aborted)
          throw new a();
        D-- <= 0 && (yield I);
      }
    }).call(this);
  }
  function pe(D, H = void 0) {
    return H != null && h(H, "options"), (H == null ? void 0 : H.signal) != null && f(H.signal, "options.signal"), D = ce(D), (async function* () {
      var he;
      if (H != null && (he = H.signal) !== null && he !== void 0 && he.aborted)
        throw new a();
      for await (const I of this) {
        var de;
        if (H != null && (de = H.signal) !== null && de !== void 0 && de.aborted)
          throw new a();
        if (D-- > 0 && (yield I), D <= 0)
          return;
      }
    }).call(this);
  }
  return xt.streamReturningOperators = {
    asIndexedPairs: y(se, "readable.asIndexedPairs will be removed in a future version."),
    drop: ge,
    filter: g,
    flatMap: oe,
    map: ne,
    take: pe,
    compose: L
  }, xt.promiseReturningOperators = {
    every: ye,
    forEach: ae,
    reduce: J,
    toArray: U,
    some: ue,
    find: q
  }, xt;
}
var fr, dn;
function Pn() {
  if (dn) return fr;
  dn = 1;
  const { ArrayPrototypePop: l, Promise: e } = Ae(), { isIterable: t, isNodeStream: r, isWebStream: s } = Ue(), { pipelineImpl: a } = wr(), { finished: f } = ze();
  Fn();
  function o(...h) {
    return new e((p, w) => {
      let S, P;
      const j = h[h.length - 1];
      if (j && typeof j == "object" && !r(j) && !t(j) && !s(j)) {
        const T = l(h);
        S = T.signal, P = T.end;
      }
      a(
        h,
        (T, v) => {
          T ? w(T) : p(v);
        },
        {
          signal: S,
          end: P
        }
      );
    });
  }
  return fr = {
    finished: f,
    pipeline: o
  }, fr;
}
var hn;
function Fn() {
  if (hn) return $t.exports;
  hn = 1;
  const { Buffer: l } = $e(), { ObjectDefineProperty: e, ObjectKeys: t, ReflectApply: r } = Ae(), {
    promisify: { custom: s }
  } = Fe(), { streamReturningOperators: a, promiseReturningOperators: f } = bi(), {
    codes: { ERR_ILLEGAL_CONSTRUCTOR: o }
  } = Le(), h = Ln(), { setDefaultHighWaterMark: p, getDefaultHighWaterMark: w } = Bt(), { pipeline: S } = wr(), { destroyer: P } = nt(), j = ze(), T = Pn(), v = Ue(), y = $t.exports = yr().Stream;
  y.isDestroyed = v.isDestroyed, y.isDisturbed = v.isDisturbed, y.isErrored = v.isErrored, y.isReadable = v.isReadable, y.isWritable = v.isWritable, y.Readable = jt();
  for (const x of t(a)) {
    let B = function(...R) {
      if (new.target)
        throw o();
      return y.Readable.from(r(m, this, R));
    };
    const m = a[x];
    e(B, "name", {
      __proto__: null,
      value: m.name
    }), e(B, "length", {
      __proto__: null,
      value: m.length
    }), e(y.Readable.prototype, x, {
      __proto__: null,
      value: B,
      enumerable: !1,
      configurable: !0,
      writable: !0
    });
  }
  for (const x of t(f)) {
    let B = function(...R) {
      if (new.target)
        throw o();
      return r(m, this, R);
    };
    const m = f[x];
    e(B, "name", {
      __proto__: null,
      value: m.name
    }), e(B, "length", {
      __proto__: null,
      value: m.length
    }), e(y.Readable.prototype, x, {
      __proto__: null,
      value: B,
      enumerable: !1,
      configurable: !0,
      writable: !0
    });
  }
  y.Writable = gr(), y.Duplex = De(), y.Transform = Bn(), y.PassThrough = jn(), y.pipeline = S;
  const { addAbortSignal: b } = Nt();
  return y.addAbortSignal = b, y.finished = j, y.destroy = P, y.compose = h, y.setDefaultHighWaterMark = p, y.getDefaultHighWaterMark = w, e(y, "promises", {
    __proto__: null,
    configurable: !0,
    enumerable: !0,
    get() {
      return T;
    }
  }), e(S, s, {
    __proto__: null,
    enumerable: !0,
    get() {
      return T.pipeline;
    }
  }), e(j, s, {
    __proto__: null,
    enumerable: !0,
    get() {
      return T.finished;
    }
  }), y.Stream = y, y._isUint8Array = function(m) {
    return m instanceof Uint8Array;
  }, y._uint8ArrayToBuffer = function(m) {
    return l.from(m.buffer, m.byteOffset, m.byteLength);
  }, $t.exports;
}
var pn;
function yi() {
  return pn || (pn = 1, (function(l) {
    const e = Fn(), t = Pn(), r = e.Readable.destroy;
    l.exports = e.Readable, l.exports._uint8ArrayToBuffer = e._uint8ArrayToBuffer, l.exports._isUint8Array = e._isUint8Array, l.exports.isDisturbed = e.isDisturbed, l.exports.isErrored = e.isErrored, l.exports.isReadable = e.isReadable, l.exports.Readable = e.Readable, l.exports.Writable = e.Writable, l.exports.Duplex = e.Duplex, l.exports.Transform = e.Transform, l.exports.PassThrough = e.PassThrough, l.exports.addAbortSignal = e.addAbortSignal, l.exports.finished = e.finished, l.exports.destroy = e.destroy, l.exports.destroy = r, l.exports.pipeline = e.pipeline, l.exports.compose = e.compose, Object.defineProperty(e, "promises", {
      configurable: !0,
      enumerable: !0,
      get() {
        return t;
      }
    }), l.exports.Stream = e.Stream, l.exports.default = l.exports;
  })(Dt)), Dt.exports;
}
var kn = yi();
const cr = Symbol("iter");
function ht(l, e, t = 4) {
  if (t === 0)
    return Object.assign(l, e);
  for (const r in e)
    l[r] = ht(l[r] || /* @__PURE__ */ Object.create(null), e[r], t - 1);
  return l;
}
function On(l, e, t = 4) {
  let r = !1;
  for (const s in l)
    if (s in e) {
      const a = t === 0 ? null : On(l[s], e[s], t - 1);
      if (a !== !1)
        r = r || /* @__PURE__ */ Object.create(null), r[s] = a;
      else if (t === 3)
        return !1;
    }
  return r;
}
function Cn(l, e, t = 4) {
  let r = !1;
  for (const s in l)
    if (!(s in e))
      r = r || /* @__PURE__ */ Object.create(null), r[s] = t === 0 ? null : ht({}, l[s], t - 1);
    else if (t !== 0) {
      const a = Cn(l[s], e[s], t - 1);
      if (a !== !1)
        r = r || /* @__PURE__ */ Object.create(null), r[s] = a;
      else if (t === 3)
        return !1;
    }
  return r;
}
class gi {
  constructor(e = {}) {
    this._id = 1, this._ids = /* @__PURE__ */ Object.create(null), this._ids[""] = 1, this._entities = /* @__PURE__ */ Object.create(null), this._entities[1] = "", this._blankNodeIndex = 0, this._factory = e.factory || Ye;
  }
  _termFromId(e) {
    if (e[0] === ".") {
      const t = this._entities, r = e.split(".");
      return this._factory.quad(
        this._termFromId(t[r[1]]),
        this._termFromId(t[r[2]]),
        this._termFromId(t[r[3]]),
        r[4] && this._termFromId(t[r[4]])
      );
    }
    return ct(e, this._factory);
  }
  _termToNumericId(e) {
    if (e.termType === "Quad") {
      const t = this._termToNumericId(e.subject), r = this._termToNumericId(e.predicate), s = this._termToNumericId(e.object);
      let a;
      return t && r && s && (_r(e.graph) || (a = this._termToNumericId(e.graph))) && this._ids[a ? `.${t}.${r}.${s}.${a}` : `.${t}.${r}.${s}`];
    }
    return this._ids[Ze(e)];
  }
  _termToNewNumericId(e) {
    const t = e && e.termType === "Quad" ? `.${this._termToNewNumericId(e.subject)}.${this._termToNewNumericId(e.predicate)}.${this._termToNewNumericId(e.object)}${_r(e.graph) ? "" : `.${this._termToNewNumericId(e.graph)}`}` : Ze(e);
    return this._ids[t] || (this._ids[this._entities[++this._id] = t] = this._id);
  }
  createBlankNode(e) {
    let t, r;
    if (e)
      for (t = e = `_:${e}`, r = 1; this._ids[t]; )
        t = e + r++;
    else
      do
        t = `_:b${this._blankNodeIndex++}`;
      while (this._ids[t]);
    return this._ids[t] = ++this._id, this._entities[this._id] = t, this._factory.blankNode(t.substr(2));
  }
}
class Pe {
  constructor(e, t) {
    this._size = 0, this._graphs = /* @__PURE__ */ Object.create(null), !t && e && !e[0] && typeof e.match != "function" && (t = e, e = null), t = t || {}, this._factory = t.factory || Ye, this._entityIndex = t.entityIndex || new gi({ factory: this._factory }), this._entities = this._entityIndex._entities, this._termFromId = this._entityIndex._termFromId.bind(this._entityIndex), this._termToNumericId = this._entityIndex._termToNumericId.bind(this._entityIndex), this._termToNewNumericId = this._entityIndex._termToNewNumericId.bind(this._entityIndex), e && this.addAll(e);
  }
  // ## Public properties
  // ### `size` returns the number of quads in the store
  get size() {
    let e = this._size;
    if (e !== null)
      return e;
    e = 0;
    const t = this._graphs;
    let r, s;
    for (const a in t)
      for (const f in r = t[a].subjects)
        for (const o in s = r[f])
          e += Object.keys(s[o]).length;
    return this._size = e;
  }
  // ## Private methods
  // ### `_addToIndex` adds a quad to a three-layered index.
  // Returns if the index has changed, if the entry did not already exist.
  _addToIndex(e, t, r, s) {
    const a = e[t] || (e[t] = {}), f = a[r] || (a[r] = {}), o = s in f;
    return o || (f[s] = null), !o;
  }
  // ### `_removeFromIndex` removes a quad from a three-layered index
  _removeFromIndex(e, t, r, s) {
    const a = e[t], f = a[r];
    delete f[s];
    for (const o in f) return;
    delete a[r];
    for (const o in a) return;
    delete e[t];
  }
  // ### `_findInIndex` finds a set of quads in a three-layered index.
  // The index base is `index0` and the keys at each level are `key0`, `key1`, and `key2`.
  // Any of these keys can be undefined, which is interpreted as a wildcard.
  // `name0`, `name1`, and `name2` are the names of the keys at each level,
  // used when reconstructing the resulting quad
  // (for instance: _subject_, _predicate_, and _object_).
  // Finally, `graphId` will be the graph of the created quads.
  *_findInIndex(e, t, r, s, a, f, o, h) {
    let p, w, S;
    const P = this._entities, j = this._termFromId(P[h]), T = { subject: null, predicate: null, object: null };
    t && ((p = e, e = {})[t] = p[t]);
    for (const v in e)
      if (w = e[v]) {
        T[a] = this._termFromId(P[v]), r && ((p = w, w = {})[r] = p[r]);
        for (const y in w)
          if (S = w[y]) {
            T[f] = this._termFromId(P[y]);
            const b = s ? s in S ? [s] : [] : Object.keys(S);
            for (let x = 0; x < b.length; x++)
              T[o] = this._termFromId(P[b[x]]), yield this._factory.quad(T.subject, T.predicate, T.object, j);
          }
      }
  }
  // ### `_loop` executes the callback on all keys of index 0
  _loop(e, t) {
    for (const r in e)
      t(r);
  }
  // ### `_loopByKey0` executes the callback on all keys of a certain entry in index 0
  _loopByKey0(e, t, r) {
    let s, a;
    if (s = e[t])
      for (a in s)
        r(a);
  }
  // ### `_loopByKey1` executes the callback on given keys of all entries in index 0
  _loopByKey1(e, t, r) {
    let s, a;
    for (s in e)
      a = e[s], a[t] && r(s);
  }
  // ### `_loopBy2Keys` executes the callback on given keys of certain entries in index 2
  _loopBy2Keys(e, t, r, s) {
    let a, f, o;
    if ((a = e[t]) && (f = a[r]))
      for (o in f)
        s(o);
  }
  // ### `_countInIndex` counts matching quads in a three-layered index.
  // The index base is `index0` and the keys at each level are `key0`, `key1`, and `key2`.
  // Any of these keys can be undefined, which is interpreted as a wildcard.
  _countInIndex(e, t, r, s) {
    let a = 0, f, o, h;
    t && ((f = e, e = {})[t] = f[t]);
    for (const p in e)
      if (o = e[p]) {
        r && ((f = o, o = {})[r] = f[r]);
        for (const w in o)
          (h = o[w]) && (s ? s in h && a++ : a += Object.keys(h).length);
      }
    return a;
  }
  // ### `_getGraphs` returns an array with the given graph,
  // or all graphs if the argument is null or undefined.
  _getGraphs(e) {
    return e = e === "" ? 1 : e && (this._termToNumericId(e) || -1), typeof e != "number" ? this._graphs : { [e]: this._graphs[e] };
  }
  // ### `_uniqueEntities` returns a function that accepts an entity ID
  // and passes the corresponding entity to callback if it hasn't occurred before.
  _uniqueEntities(e) {
    const t = /* @__PURE__ */ Object.create(null);
    return (r) => {
      r in t || (t[r] = !0, e(this._termFromId(this._entities[r], this._factory)));
    };
  }
  // ## Public methods
  // ### `add` adds the specified quad to the dataset.
  // Returns the dataset instance it was called on.
  // Existing quads, as defined in Quad.equals, will be ignored.
  add(e) {
    return this.addQuad(e), this;
  }
  // ### `addQuad` adds a new quad to the store.
  // Returns if the quad index has changed, if the quad did not already exist.
  addQuad(e, t, r, s) {
    t || (s = e.graph, r = e.object, t = e.predicate, e = e.subject), s = s ? this._termToNewNumericId(s) : 1;
    let a = this._graphs[s];
    return a || (a = this._graphs[s] = { subjects: {}, predicates: {}, objects: {} }, Object.freeze(a)), e = this._termToNewNumericId(e), t = this._termToNewNumericId(t), r = this._termToNewNumericId(r), this._addToIndex(a.subjects, e, t, r) ? (this._addToIndex(a.predicates, t, r, e), this._addToIndex(a.objects, r, e, t), this._size = null, !0) : !1;
  }
  // ### `addQuads` adds multiple quads to the store
  addQuads(e) {
    for (let t = 0; t < e.length; t++)
      this.addQuad(e[t]);
  }
  // ### `delete` removes the specified quad from the dataset.
  // Returns the dataset instance it was called on.
  delete(e) {
    return this.removeQuad(e), this;
  }
  // ### `has` determines whether a dataset includes a certain quad or quad pattern.
  has(e, t, r, s) {
    return e && e.subject && ({ subject: e, predicate: t, object: r, graph: s } = e), !this.readQuads(e, t, r, s).next().done;
  }
  // ### `import` adds a stream of quads to the store
  import(e) {
    return e.on("data", (t) => {
      this.addQuad(t);
    }), e;
  }
  // ### `removeQuad` removes a quad from the store if it exists
  removeQuad(e, t, r, s) {
    t || ({ subject: e, predicate: t, object: r, graph: s } = e), s = s ? this._termToNumericId(s) : 1;
    const a = this._graphs;
    let f, o, h;
    if (!(e = e && this._termToNumericId(e)) || !(t = t && this._termToNumericId(t)) || !(r = r && this._termToNumericId(r)) || !(f = a[s]) || !(o = f.subjects[e]) || !(h = o[t]) || !(r in h))
      return !1;
    this._removeFromIndex(f.subjects, e, t, r), this._removeFromIndex(f.predicates, t, r, e), this._removeFromIndex(f.objects, r, e, t), this._size !== null && this._size--;
    for (e in f.subjects) return !0;
    return delete a[s], !0;
  }
  // ### `removeQuads` removes multiple quads from the store
  removeQuads(e) {
    for (let t = 0; t < e.length; t++)
      this.removeQuad(e[t]);
  }
  // ### `remove` removes a stream of quads from the store
  remove(e) {
    return e.on("data", (t) => {
      this.removeQuad(t);
    }), e;
  }
  // ### `removeMatches` removes all matching quads from the store
  // Setting any field to `undefined` or `null` indicates a wildcard.
  removeMatches(e, t, r, s) {
    const a = new kn.Readable({ objectMode: !0 }), f = this.readQuads(e, t, r, s);
    return a._read = (o) => {
      for (; --o >= 0; ) {
        const { done: h, value: p } = f.next();
        if (h) {
          a.push(null);
          return;
        }
        a.push(p);
      }
    }, this.remove(a);
  }
  // ### `deleteGraph` removes all triples with the given graph from the store
  deleteGraph(e) {
    return this.removeMatches(null, null, null, e);
  }
  // ### `getQuads` returns an array of quads matching a pattern.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  getQuads(e, t, r, s) {
    return [...this.readQuads(e, t, r, s)];
  }
  /**
   * `readQuads` returns a generator of quads matching a pattern.
   * Setting any field to `undefined` or `null` indicates a wildcard.
   * @deprecated Use `match` instead.
   */
  *readQuads(e, t, r, s) {
    const a = this._getGraphs(s);
    let f, o, h, p;
    if (!(e && !(o = this._termToNumericId(e)) || t && !(h = this._termToNumericId(t)) || r && !(p = this._termToNumericId(r))))
      for (const w in a)
        (f = a[w]) && (o ? p ? yield* this._findInIndex(
          f.objects,
          p,
          o,
          h,
          "object",
          "subject",
          "predicate",
          w
        ) : yield* this._findInIndex(
          f.subjects,
          o,
          h,
          null,
          "subject",
          "predicate",
          "object",
          w
        ) : h ? yield* this._findInIndex(
          f.predicates,
          h,
          p,
          null,
          "predicate",
          "object",
          "subject",
          w
        ) : p ? yield* this._findInIndex(
          f.objects,
          p,
          null,
          null,
          "object",
          "subject",
          "predicate",
          w
        ) : yield* this._findInIndex(
          f.subjects,
          null,
          null,
          null,
          "subject",
          "predicate",
          "object",
          w
        ));
  }
  // ### `match` returns a new dataset that is comprised of all quads in the current instance matching the given arguments.
  // The logic described in Quad Matching is applied for each quad in this dataset to check if it should be included in the output dataset.
  // Note: This method always returns a new DatasetCore, even if that dataset contains no quads.
  // Note: Since a DatasetCore is an unordered set, the order of the quads within the returned sequence is arbitrary.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  // For backwards compatibility, the object return also implements the Readable stream interface.
  match(e, t, r, s) {
    return new Ge(this, e, t, r, s, { entityIndex: this._entityIndex });
  }
  // ### `countQuads` returns the number of quads matching a pattern.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  countQuads(e, t, r, s) {
    const a = this._getGraphs(s);
    let f = 0, o, h, p, w;
    if (e && !(h = this._termToNumericId(e)) || t && !(p = this._termToNumericId(t)) || r && !(w = this._termToNumericId(r)))
      return 0;
    for (const S in a)
      (o = a[S]) && (e ? r ? f += this._countInIndex(o.objects, w, h, p) : f += this._countInIndex(o.subjects, h, p, w) : t ? f += this._countInIndex(o.predicates, p, w, h) : f += this._countInIndex(o.objects, w, h, p));
    return f;
  }
  // ### `forEach` executes the callback on all quads.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  forEach(e, t, r, s, a) {
    this.some((f) => (e(f, this), !1), t, r, s, a);
  }
  // ### `every` executes the callback on all quads,
  // and returns `true` if it returns truthy for all them.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  every(e, t, r, s, a) {
    return !this.some((f) => !e(f, this), t, r, s, a);
  }
  // ### `some` executes the callback on all quads,
  // and returns `true` if it returns truthy for any of them.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  some(e, t, r, s, a) {
    for (const f of this.readQuads(t, r, s, a))
      if (e(f, this))
        return !0;
    return !1;
  }
  // ### `getSubjects` returns all subjects that match the pattern.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  getSubjects(e, t, r) {
    const s = [];
    return this.forSubjects((a) => {
      s.push(a);
    }, e, t, r), s;
  }
  // ### `forSubjects` executes the callback on all subjects that match the pattern.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  forSubjects(e, t, r, s) {
    const a = this._getGraphs(s);
    let f, o, h;
    if (e = this._uniqueEntities(e), !(t && !(o = this._termToNumericId(t)) || r && !(h = this._termToNumericId(r))))
      for (s in a)
        (f = a[s]) && (o ? h ? this._loopBy2Keys(f.predicates, o, h, e) : this._loopByKey1(f.subjects, o, e) : h ? this._loopByKey0(f.objects, h, e) : this._loop(f.subjects, e));
  }
  // ### `getPredicates` returns all predicates that match the pattern.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  getPredicates(e, t, r) {
    const s = [];
    return this.forPredicates((a) => {
      s.push(a);
    }, e, t, r), s;
  }
  // ### `forPredicates` executes the callback on all predicates that match the pattern.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  forPredicates(e, t, r, s) {
    const a = this._getGraphs(s);
    let f, o, h;
    if (e = this._uniqueEntities(e), !(t && !(o = this._termToNumericId(t)) || r && !(h = this._termToNumericId(r))))
      for (s in a)
        (f = a[s]) && (o ? h ? this._loopBy2Keys(f.objects, h, o, e) : this._loopByKey0(f.subjects, o, e) : h ? this._loopByKey1(f.predicates, h, e) : this._loop(f.predicates, e));
  }
  // ### `getObjects` returns all objects that match the pattern.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  getObjects(e, t, r) {
    const s = [];
    return this.forObjects((a) => {
      s.push(a);
    }, e, t, r), s;
  }
  // ### `forObjects` executes the callback on all objects that match the pattern.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  forObjects(e, t, r, s) {
    const a = this._getGraphs(s);
    let f, o, h;
    if (e = this._uniqueEntities(e), !(t && !(o = this._termToNumericId(t)) || r && !(h = this._termToNumericId(r))))
      for (s in a)
        (f = a[s]) && (o ? h ? this._loopBy2Keys(f.subjects, o, h, e) : this._loopByKey1(f.objects, o, e) : h ? this._loopByKey0(f.predicates, h, e) : this._loop(f.objects, e));
  }
  // ### `getGraphs` returns all graphs that match the pattern.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  getGraphs(e, t, r) {
    const s = [];
    return this.forGraphs((a) => {
      s.push(a);
    }, e, t, r), s;
  }
  // ### `forGraphs` executes the callback on all graphs that match the pattern.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  forGraphs(e, t, r, s) {
    for (const a in this._graphs)
      this.some((f) => (e(f.graph), !0), t, r, s, this._termFromId(this._entities[a]));
  }
  // ### `createBlankNode` creates a new blank node, returning its name
  createBlankNode(e) {
    return this._entityIndex.createBlankNode(e);
  }
  // ### `extractLists` finds and removes all list triples
  // and returns the items per list.
  extractLists({ remove: e = !1, ignoreErrors: t = !1 } = {}) {
    const r = {}, s = t ? (() => !0) : ((o, h) => {
      throw new Error(`${o.value} ${h}`);
    }), a = this.getQuads(null, ve.rdf.rest, ve.rdf.nil, null), f = e ? [...a] : [];
    return a.forEach((o) => {
      const h = [];
      let p = !1, w, S;
      const P = o.graph;
      let j = o.subject;
      for (; j && !p; ) {
        const T = this.getQuads(null, null, j, null), v = this.getQuads(j, null, null, null);
        let y, b = null, x = null, m = null;
        for (let B = 0; B < v.length && !p; B++)
          y = v[B], y.graph.equals(P) ? w ? p = s(j, "has non-list arcs out") : y.predicate.value === ve.rdf.first ? b ? p = s(j, "has multiple rdf:first arcs") : f.push(b = y) : y.predicate.value === ve.rdf.rest ? x ? p = s(j, "has multiple rdf:rest arcs") : f.push(x = y) : T.length ? p = s(j, "can't be subject and object") : (w = y, S = "subject") : p = s(j, "not confined to single graph");
        for (let B = 0; B < T.length && !p; ++B)
          y = T[B], w ? p = s(j, "can't have coreferences") : y.predicate.value === ve.rdf.rest ? m ? p = s(j, "has incoming rdf:rest arcs") : m = y : (w = y, S = "object");
        b ? h.unshift(b.object) : p = s(j, "has no list head"), j = m && m.subject;
      }
      p ? e = !1 : w && (r[w[S].value] = h);
    }), e && this.removeQuads(f), r;
  }
  /**
   * Returns `true` if the current dataset is a superset of the given dataset; in other words, returns `true` if
   * the given dataset is a subset of, i.e., is contained within, the current dataset.
   *
   * Blank Nodes will be normalized.
   */
  addAll(e) {
    if (e instanceof Ge && (e = e.filtered), Array.isArray(e))
      this.addQuads(e);
    else if (e instanceof Pe && e._entityIndex === this._entityIndex)
      e._size !== 0 && (this._graphs = ht(this._graphs, e._graphs), this._size = null);
    else
      for (const t of e)
        this.add(t);
    return this;
  }
  /**
   * Returns `true` if the current dataset is a superset of the given dataset; in other words, returns `true` if
   * the given dataset is a subset of, i.e., is contained within, the current dataset.
   *
   * Blank Nodes will be normalized.
   */
  contains(e) {
    if (e instanceof Ge && (e = e.filtered), e === this)
      return !0;
    if (!(e instanceof Pe) || this._entityIndex !== e._entityIndex)
      return e.every((p) => this.has(p));
    const t = this._graphs, r = e._graphs;
    let s, a, f, o, h;
    for (const p in r) {
      if (!(s = t[p])) return !1;
      s = s.subjects;
      for (const w in a = r[p].subjects) {
        if (!(f = s[w])) return !1;
        for (const S in o = a[w]) {
          if (!(h = f[S])) return !1;
          for (const P in o[S])
            if (!(P in h)) return !1;
        }
      }
    }
    return !0;
  }
  /**
   * This method removes the quads in the current dataset that match the given arguments.
   *
   * The logic described in {@link https://rdf.js.org/dataset-spec/#quad-matching|Quad Matching} is applied for each
   * quad in this dataset, to select the quads which will be deleted.
   *
   * @param subject   The optional exact subject to match.
   * @param predicate The optional exact predicate to match.
   * @param object    The optional exact object to match.
   * @param graph     The optional exact graph to match.
   */
  deleteMatches(e, t, r, s) {
    for (const a of this.match(e, t, r, s))
      this.removeQuad(a);
    return this;
  }
  /**
   * Returns a new dataset that contains all quads from the current dataset that are not included in the given dataset.
   */
  difference(e) {
    if (e && e instanceof Ge && (e = e.filtered), e === this)
      return new Pe({ entityIndex: this._entityIndex });
    if (e instanceof Pe && e._entityIndex === this._entityIndex) {
      const t = new Pe({ entityIndex: this._entityIndex }), r = Cn(this._graphs, e._graphs);
      return r && (t._graphs = r, t._size = null), t;
    }
    return this.filter((t) => !e.has(t));
  }
  /**
   * Returns true if the current dataset contains the same graph structure as the given dataset.
   *
   * Blank Nodes will be normalized.
   */
  equals(e) {
    return e instanceof Ge && (e = e.filtered), e === this || this.size === e.size && this.contains(e);
  }
  /**
   * Creates a new dataset with all the quads that pass the test implemented by the provided `iteratee`.
   *
   * This method is aligned with Array.prototype.filter() in ECMAScript-262.
   */
  filter(e) {
    const t = new Pe({ entityIndex: this._entityIndex });
    for (const r of this)
      e(r, this) && t.add(r);
    return t;
  }
  /**
   * Returns a new dataset containing all quads from the current dataset that are also included in the given dataset.
   */
  intersection(e) {
    if (e instanceof Ge && (e = e.filtered), e === this) {
      const t = new Pe({ entityIndex: this._entityIndex });
      return t._graphs = ht(/* @__PURE__ */ Object.create(null), this._graphs), t._size = this._size, t;
    } else if (e instanceof Pe && this._entityIndex === e._entityIndex) {
      const t = new Pe({ entityIndex: this._entityIndex }), r = On(e._graphs, this._graphs);
      return r && (t._graphs = r, t._size = null), t;
    }
    return this.filter((t) => e.has(t));
  }
  /**
   * Returns a new dataset containing all quads returned by applying `iteratee` to each quad in the current dataset.
   */
  map(e) {
    const t = new Pe({ entityIndex: this._entityIndex });
    for (const r of this)
      t.add(e(r, this));
    return t;
  }
  /**
   * This method calls the `iteratee` method on each `quad` of the `Dataset`. The first time the `iteratee` method
   * is called, the `accumulator` value is the `initialValue`, or, if not given, equals the first quad of the `Dataset`.
   * The return value of each call to the `iteratee` method is used as the `accumulator` value for the next call.
   *
   * This method returns the return value of the last `iteratee` call.
   *
   * This method is aligned with `Array.prototype.reduce()` in ECMAScript-262.
   */
  reduce(e, t) {
    const r = this.readQuads();
    let s = t === void 0 ? r.next().value : t;
    for (const a of r)
      s = e(s, a, this);
    return s;
  }
  /**
   * Returns the set of quads within the dataset as a host-language-native sequence, for example an `Array` in
   * ECMAScript-262.
   *
   * Since a `Dataset` is an unordered set, the order of the quads within the returned sequence is arbitrary.
   */
  toArray() {
    return this.getQuads();
  }
  /**
   * Returns an N-Quads string representation of the dataset, preprocessed with the
   * {@link https://json-ld.github.io/normalization/spec/|RDF Dataset Normalization} algorithm.
   */
  toCanonical() {
    throw new Error("not implemented");
  }
  /**
   * Returns a stream that contains all quads of the dataset.
   */
  toStream() {
    return this.match();
  }
  /**
   * Returns an N-Quads string representation of the dataset.
   *
   * No prior normalization is required, therefore the results for the same quads may vary depending on the `Dataset`
   * implementation.
   */
  toString() {
    return new vn().quadsToString(this);
  }
  /**
   * Returns a new `Dataset` that is a concatenation of this dataset and the quads given as an argument.
   */
  union(e) {
    const t = new Pe({ entityIndex: this._entityIndex });
    return t._graphs = ht(/* @__PURE__ */ Object.create(null), this._graphs), t._size = this._size, t.addAll(e), t;
  }
  // ### Store is an iterable.
  // Can be used where iterables are expected: for...of loops, array spread operator,
  // `yield*`, and destructuring assignment (order is not guaranteed).
  *[Symbol.iterator]() {
    yield* this.readQuads();
  }
}
function Ce(l, e, t = 0) {
  const r = e[t];
  if (r && !(r in l))
    return !1;
  let s = !1;
  for (const a in r ? { [r]: l[r] } : l) {
    const f = t === 2 ? null : Ce(l[a], e, t + 1);
    f !== !1 && (s = s || /* @__PURE__ */ Object.create(null), s[a] = f);
  }
  return s;
}
class Ge extends kn.Readable {
  constructor(e, t, r, s, a, f) {
    super({ objectMode: !0 }), Object.assign(this, { n3Store: e, subject: t, predicate: r, object: s, graph: a, options: f });
  }
  get filtered() {
    if (!this._filtered) {
      const { n3Store: e, graph: t, object: r, predicate: s, subject: a } = this, f = this._filtered = new Pe({ factory: e._factory, entityIndex: this.options.entityIndex });
      let o, h, p;
      if (a && !(o = f._termToNumericId(a)) || s && !(h = f._termToNumericId(s)) || r && !(p = f._termToNumericId(r)))
        return f;
      const w = e._getGraphs(t);
      for (const S in w) {
        let P, j, T, v;
        (v = w[S]) && (!o && h ? (j = Ce(v.predicates, [h, p, o])) && (P = Ce(v.subjects, [o, h, p]), T = Ce(v.objects, [p, o, h])) : p ? (T = Ce(v.objects, [p, o, h])) && (P = Ce(v.subjects, [o, h, p]), j = Ce(v.predicates, [h, p, o])) : (P = Ce(v.subjects, [o, h, p])) && (j = Ce(v.predicates, [h, p, o]), T = Ce(v.objects, [p, o, h])), P && (f._graphs[S] = { subjects: P, predicates: j, objects: T }));
      }
      f._size = null;
    }
    return this._filtered;
  }
  get size() {
    return this.filtered.size;
  }
  _read(e) {
    e > 0 && !this[cr] && (this[cr] = this[Symbol.iterator]());
    const t = this[cr];
    for (; --e >= 0; ) {
      const { done: r, value: s } = t.next();
      if (r) {
        this.push(null);
        return;
      }
      this.push(s);
    }
  }
  addAll(e) {
    return this.filtered.addAll(e);
  }
  contains(e) {
    return this.filtered.contains(e);
  }
  deleteMatches(e, t, r, s) {
    return this.filtered.deleteMatches(e, t, r, s);
  }
  difference(e) {
    return this.filtered.difference(e);
  }
  equals(e) {
    return this.filtered.equals(e);
  }
  every(e, t, r, s, a) {
    return this.filtered.every(e, t, r, s, a);
  }
  filter(e) {
    return this.filtered.filter(e);
  }
  forEach(e, t, r, s, a) {
    return this.filtered.forEach(e, t, r, s, a);
  }
  import(e) {
    return this.filtered.import(e);
  }
  intersection(e) {
    return this.filtered.intersection(e);
  }
  map(e) {
    return this.filtered.map(e);
  }
  some(e, t, r, s, a) {
    return this.filtered.some(e, t, r, s, a);
  }
  toCanonical() {
    return this.filtered.toCanonical();
  }
  toStream() {
    return this._filtered ? this._filtered.toStream() : this.n3Store.match(this.subject, this.predicate, this.object, this.graph);
  }
  union(e) {
    return this._filtered ? this._filtered.union(e) : this.n3Store.match(this.subject, this.predicate, this.object, this.graph).addAll(e);
  }
  toArray() {
    return this._filtered ? this._filtered.toArray() : this.n3Store.getQuads(this.subject, this.predicate, this.object, this.graph);
  }
  reduce(e, t) {
    return this.filtered.reduce(e, t);
  }
  toString() {
    return new vn().quadsToString(this);
  }
  add(e) {
    return this.filtered.add(e);
  }
  delete(e) {
    return this.filtered.delete(e);
  }
  has(e) {
    return this.filtered.has(e);
  }
  match(e, t, r, s) {
    return new Ge(this.filtered, e, t, r, s, this.options);
  }
  *[Symbol.iterator]() {
    yield* this._filtered || this.n3Store.readQuads(this.subject, this.predicate, this.object, this.graph);
  }
}
const { namedNode: We } = Ye, _e = "http://www.w3.org/ns/prov#", _n = "http://www.w3.org/1999/02/22-rdf-syntax-ns#type", et = "http://purl.org/dc/terms/", wi = "http://purl.org/net/p-plan#", At = [
  "http://www.w3.org/2004/02/skos/core#prefLabel",
  et + "title",
  "https://schema.org/name",
  "http://schema.org/name",
  "http://xmlns.com/foaf/0.1/name",
  "http://www.w3.org/2000/01/rdf-schema#label"
], vt = [
  "http://www.w3.org/2004/02/skos/core#definition",
  _e + "definition",
  et + "description",
  "http://www.w3.org/2000/01/rdf-schema#comment",
  "https://schema.org/description",
  "http://schema.org/description"
], mi = new Set([
  "wasGeneratedBy",
  "generated",
  "qualifiedGeneration",
  "wasDerivedFrom",
  "wasQuotedFrom",
  "wasRevisionOf",
  "hadPrimarySource",
  "qualifiedDerivation",
  "qualifiedQuotation",
  "qualifiedRevision",
  "qualifiedPrimarySource",
  "wasAttributedTo",
  "qualifiedAttribution",
  "used",
  "qualifiedUsage",
  "wasInformedBy",
  "qualifiedCommunication",
  "wasAssociatedWith",
  "qualifiedAssociation",
  "actedOnBehalfOf",
  "qualifiedDelegation",
  "wasInvalidatedBy",
  "qualifiedInvalidation"
].map((l) => _e + l));
function Mn(l) {
  return l.kind === "bnode" ? "_:" + l.value : l.kind === "literal" ? '"' + l.value : l.value;
}
function xi(l) {
  return l.kind === "iri" && /^https?:\/\//.test(l.value);
}
function He(l) {
  switch (l.termType) {
    case "BlankNode":
      return "_:" + l.value;
    case "Literal":
      return `"${l.value}"@${l.language}^^${l.datatype.value}`;
    default:
      return l.value;
  }
}
class Be {
  constructor(e = []) {
    qe(this, "map", /* @__PURE__ */ new Map());
    this.addAll(e);
  }
  add(e) {
    this.map.set(He(e), e);
  }
  addAll(e) {
    for (const t of e) this.add(t);
  }
  has(e) {
    return this.map.has(He(e));
  }
  delete(e) {
    this.map.delete(He(e));
  }
  get size() {
    return this.map.size;
  }
  [Symbol.iterator]() {
    return this.map.values();
  }
  union(e) {
    return new Be([...this, ...e]);
  }
  minus(...e) {
    const t = new Be(this);
    return e.forEach((r) => t.delete(r)), t;
  }
  intersect(e) {
    return new Be([...this].filter((t) => e.has(t)));
  }
}
const dr = (l) => l.toLowerCase();
function Ei(l, e) {
  const t = new Pe(), r = {}, s = new Rn({ baseIRI: e, format: "text/turtle" }).parse(
    l,
    void 0,
    (a, f) => {
      r[a] = f.value;
    }
  );
  return t.addQuads(s), { store: t, prefixes: r };
}
class Si {
  constructor(e, t = {}, r = "en") {
    qe(this, "activities");
    this.store = e, this.prefixes = t, this.language = r, this.activities = this.findActivities();
  }
  // --- graph helpers ---------------------------------------------------------------------
  /** Objects reached from node by following the given predicates in turn. */
  objects(e, ...t) {
    let r = e instanceof Be ? e : new Be([e]);
    for (const s of t) {
      const a = new Be();
      for (const f of r)
        f.termType !== "Literal" && a.addAll(this.store.getObjects(f, We(s), null));
      r = a;
    }
    return r;
  }
  /** Subjects that reach node by following the given predicates in turn. */
  subjects(e, ...t) {
    let r = new Be([e]);
    for (const s of [...t].reverse()) {
      const a = new Be();
      for (const f of r) a.addAll(this.store.getSubjects(We(s), f, null));
      r = a;
    }
    return r;
  }
  pickLiteral(e) {
    const t = (s) => {
      const a = (s.language || "").toLowerCase();
      return a.split("-")[0] === this.language ? 0 : a ? a.split("-")[0] === "en" ? 2 : 3 : 1;
    };
    let r = null;
    for (const s of e)
      s.termType === "Literal" && (r === null || t(s) < t(r)) && (r = s);
    return r ? r.value : null;
  }
  firstBy(e, t) {
    for (const r of t) {
      const s = this.pickLiteral(this.objects(e, r));
      if (s) return s;
    }
    return null;
  }
  label(e) {
    return this.firstBy(e, At);
  }
  definition(e) {
    return this.firstBy(e, vt);
  }
  nodeId(e) {
    if (e.termType === "NamedNode") {
      let t = null;
      for (const [r, s] of Object.entries(this.prefixes)) {
        const a = e.value.slice(s.length);
        r && e.value.startsWith(s) && /^[\w][\w.-]*$/.test(a) && (!t || s.length > this.prefixes[t[0]].length) && (t = [r, a]);
      }
      return t ? `${t[0]}:${t[1]}` : e.value;
    }
    return e.termType === "BlankNode" ? "(anonymous)" : e.value;
  }
  /** prov:type and rdf:type values, without the PROV base class the node is listed under. */
  types(e, t) {
    return [...this.objects(e, _e + "type").union(this.objects(e, _n)).minus(We(t))].sort((s, a) => {
      const f = s.termType === "Literal" ? 1 : 0, o = a.termType === "Literal" ? 1 : 0;
      return f - o || (s.value < a.value ? -1 : s.value > a.value ? 1 : 0);
    });
  }
  // --- PROV relations --------------------------------------------------------------------
  findActivities() {
    const e = this.store, t = new Be(e.getSubjects(We(_n), We(_e + "Activity"), null));
    for (const r of [
      "used",
      "generated",
      "wasAssociatedWith",
      "startedAtTime",
      "endedAtTime",
      "wasInformedBy",
      "qualifiedUsage",
      "qualifiedAssociation"
    ])
      t.addAll(e.getSubjects(We(_e + r), null, null));
    for (const r of ["wasGeneratedBy", "wasInformedBy", "wasInvalidatedBy"])
      t.addAll(e.getObjects(null, We(_e + r), null).filter((s) => s.termType !== "Literal"));
    for (const r of e.getObjects(null, We(_e + "qualifiedGeneration"), null))
      t.addAll(this.objects(r, _e + "activity"));
    return t;
  }
  used(e) {
    return this.objects(e, _e + "used").union(this.objects(e, _e + "qualifiedUsage", _e + "entity"));
  }
  generated(e) {
    return this.objects(e, _e + "generated").union(this.subjects(e, _e + "wasGeneratedBy")).union(this.subjects(e, _e + "qualifiedGeneration", _e + "activity"));
  }
  previous(e) {
    let t = this.objects(e, _e + "wasInformedBy").union(this.objects(e, _e + "qualifiedCommunication", _e + "activity"));
    for (const r of this.used(e))
      for (const s of this.activities) this.generated(s).has(r) && t.add(s);
    return t.minus(e);
  }
  following(e) {
    return new Be([...this.activities].filter((t) => this.previous(t).has(e))).minus(e);
  }
  /** Activities that are part of this one (e.g. the steps of a workflow run). */
  steps(e) {
    return this.subjects(e, et + "isPartOf").union(this.objects(e, et + "hasPart")).intersect(this.activities).minus(e);
  }
  /** Activities this one is part of (e.g. the workflow run of a step). */
  partOf(e) {
    return this.objects(e, et + "isPartOf").union(this.subjects(e, et + "hasPart")).intersect(this.activities).minus(e);
  }
  planSteps(e) {
    return this.objects(e, wi + "correspondsToStep");
  }
  /** Agents of the activity, with roles and plans from direct and qualified associations. */
  agents(e) {
    const t = /* @__PURE__ */ new Map(), r = (s) => {
      const a = He(s);
      return t.has(a) || t.set(a, { agent: s, roles: new Be(), plans: new Be() }), t.get(a);
    };
    for (const s of this.objects(e, _e + "wasAssociatedWith")) r(s);
    for (const s of this.objects(e, _e + "qualifiedAssociation")) {
      const a = this.objects(s, _e + "hadRole"), f = this.objects(s, _e + "hadPlan");
      for (const o of this.objects(s, _e + "agent")) {
        const h = r(o);
        h.roles.addAll(a), h.plans.addAll(f);
      }
    }
    return t;
  }
  onBehalfOf(e) {
    return this.objects(e, _e + "actedOnBehalfOf").union(this.objects(e, _e + "qualifiedDelegation", _e + "agent"));
  }
  /** Every node the view shows: activities, their agents, entities, roles, plans and types. */
  referencedNodes() {
    const e = new Be(this.activities);
    for (const t of this.activities) {
      e.addAll(this.types(t, _e + "Activity")), e.addAll(this.used(t)), e.addAll(this.generated(t));
      for (const { agent: r, roles: s, plans: a } of this.agents(t).values())
        e.add(r), e.addAll(s), e.addAll(a), e.addAll(this.onBehalfOf(r));
      e.addAll(this.planSteps(t));
    }
    for (const t of [...e])
      e.addAll(this.types(t, _e + "Entity")), e.addAll(this.types(t, _e + "Agent"));
    return e;
  }
  /** Whether the graph uses at least one chain-defining PROV-O predicate (see CHAIN_PREDICATES). */
  hasChainPredicates() {
    return this.store.some((e) => mi.has(e.predicate.value), null, null, null, null);
  }
  // --- model -----------------------------------------------------------------------------
  ref(e) {
    return e.termType === "Literal" ? { kind: "literal", value: e.value, id: e.value, label: null, definition: null } : e.termType === "BlankNode" ? { kind: "bnode", value: e.value, id: "(anonymous)", label: null, definition: null } : { kind: "iri", value: e.value, id: this.nodeId(e), label: this.label(e), definition: this.definition(e) };
  }
  name(e) {
    return this.label(e) ?? this.nodeId(e);
  }
  /** Activities in workflow order: each after its previous activities where possible. */
  ordered() {
    const e = (f) => {
      const o = [...this.objects(f, _e + "startedAtTime")][0];
      return [this.partOf(f).size > 0, this.previous(f).size > 0, o ? o.value : "", dr(this.name(f))];
    }, t = (f, o) => {
      const h = e(f), p = e(o);
      for (let w = 0; w < h.length; w++) {
        if (h[w] < p[w]) return -1;
        if (h[w] > p[w]) return 1;
      }
      return 0;
    }, r = [...this.activities].sort(t), s = [], a = new Be();
    for (; r.length; ) {
      const f = new Be(r), h = r.filter((p) => {
        const w = this.previous(p);
        return [...w].every((S) => a.has(S)) || ![...w].some((S) => f.has(S));
      })[0] ?? r[0];
      s.push(h), a.add(h), r.splice(r.findIndex((p) => He(p) === He(h)), 1);
    }
    return s;
  }
  items(e, t) {
    return [...e].sort((r, s) => {
      const a = dr(this.name(r)), f = dr(this.name(s));
      return a < f ? -1 : a > f ? 1 : 0;
    }).map((r) => ({ node: this.ref(r), types: this.types(r, t).map((s) => this.ref(s)) }));
  }
  toModel() {
    const e = this.ordered(), t = {};
    e.forEach((a, f) => {
      t[He(a)] = `activity-${f + 1}`;
    });
    const r = (a) => this.items(a, _e + "Entity").map((f) => f.node);
    return { activities: e.map((a) => {
      const f = this.agents(a), o = this.items([...f.values()].map((h) => h.agent), _e + "Agent").map((h) => {
        const p = f.get(Mn(h.node));
        return {
          ...h,
          roles: r(p.roles),
          plans: r(p.plans),
          onBehalfOf: r(this.onBehalfOf(p.agent))
        };
      });
      return {
        anchor: t[He(a)],
        node: this.ref(a),
        types: this.types(a, _e + "Activity").map((h) => this.ref(h)),
        started: [...this.objects(a, _e + "startedAtTime")].map((h) => h.value),
        ended: [...this.objects(a, _e + "endedAtTime")].map((h) => h.value),
        agents: o,
        used: this.items(this.used(a), _e + "Entity"),
        generated: this.items(this.generated(a), _e + "Entity"),
        previous: this.items(this.previous(a), _e + "Activity"),
        next: this.items(this.following(a), _e + "Activity"),
        steps: this.items(this.steps(a), _e + "Activity"),
        partOf: this.items(this.partOf(a), _e + "Activity"),
        planSteps: this.items(this.planSteps(a), _e + "Entity")
      };
    }), anchors: t };
  }
}
function Ii(l, e = {}) {
  const { store: t, prefixes: r } = Ei(l, e.baseIRI);
  return new Si(t, r, e.language ?? "en");
}
const It = (l) => l == null || l === "" ? [] : (Array.isArray(l) ? l : [l]).filter((e) => typeof e == "string");
function Ri(l, e = {}) {
  return {
    sparqlEndpoints: [.../* @__PURE__ */ new Set([
      ...It(e.sparqlEndpoints),
      ...It(l == null ? void 0 : l.bblocksFallbackSparqlEndpoints)
    ])],
    rainbowInstances: [.../* @__PURE__ */ new Set([
      ...It(e.rainbowInstances),
      ...It(l == null ? void 0 : l.bblocksFallbackRainbowInstances)
    ])],
    languages: e.languages
  };
}
function Dn(l) {
  return /^https?:\/\/([^/]*\.)?example\.(org|com|net)([/:#?]|$)/.test(l);
}
function bn(l, e, t) {
  const r = t.map((f) => f.split("-")[0]);
  let s = null, a = 1 / 0;
  for (const f of l) {
    const o = e.indexOf(f.p.value);
    if (o < 0) continue;
    const h = f.o["xml:lang"] || "", p = r.indexOf(h.split("-")[0]), w = o * 100 + (p >= 0 ? p : h === "" ? 50 : h === "en" ? 60 : 70);
    w < a && (s = f.o.value, a = w);
  }
  return s;
}
function Ai(l, e = {}) {
  const t = /* @__PURE__ */ new Map(), r = e.fetch ?? ((...h) => fetch(...h)), s = l.languages ?? (typeof navigator < "u" ? [...navigator.languages] : ["en"]), a = async (h) => {
    let p = e.fetchResource;
    if (!p) {
      const S = await import("./index.esm-CF2lMt-0.js");
      p = (S.default ?? S).fetchResource;
    }
    const w = await p(h, {
      labelPredicates: At,
      descriptionPredicates: vt,
      fallbackSparqlEndpoints: l.sparqlEndpoints,
      fallbackRainbowInstances: l.rainbowInstances
    });
    return w.label ? { label: w.label, definition: w.description ?? null } : null;
  }, f = async (h) => {
    var S, P;
    const p = [...At, ...vt].map((j) => `<${j}>`).join(", "), w = `SELECT ?p ?o WHERE { <${h}> ?p ?o . FILTER(?p IN (${p})) }`;
    for (const j of l.sparqlEndpoints)
      try {
        const T = await r(j, {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/sparql-results+json" },
          body: new URLSearchParams({ query: w }).toString()
        });
        if (!T.ok) continue;
        const v = ((P = (S = await T.json()) == null ? void 0 : S.results) == null ? void 0 : P.bindings) ?? [], y = bn(v, At, s);
        if (y) return { label: y, definition: bn(v, vt, s) };
      } catch {
      }
    return null;
  }, o = async (h) => {
    if (Dn(h)) return null;
    try {
      const p = await a(h);
      if (p) return p;
    } catch {
    }
    return f(h);
  };
  return (h) => (t.has(h) || t.set(h, o(h)), t.get(h));
}
function xe(l, e = {}, ...t) {
  const r = document.createElement(l);
  for (const [s, a] of Object.entries(e)) r.setAttribute(s, a);
  for (const s of t) s && r.append(s);
  return r;
}
class vi {
  constructor(e, t) {
    qe(this, "agentExtra", (e) => {
      const t = e, r = (a) => a.flatMap((f, o) => [o ? ", " : "", this.ref(f, "instance")]), s = [];
      return t.roles.length && s.push(["as ", ...r(t.roles)]), t.plans.length && s.push(["following ", ...r(t.plans)]), t.onBehalfOf.length && s.push(["on behalf of ", ...r(t.onBehalfOf)]), s.length ? xe("span", { class: "qualifier" }, " ", ...s.flatMap((a, f) => [f ? "; " : "", ...a])) : null;
    });
    this.model = e, this.container = t;
  }
  name(e) {
    return e.label ?? e.id;
  }
  /**
   * A reference to a node. An activity on this page links to its card (unless inPage is false).
   * Any other http(s) IRI links to the IRI in a new tab. The text is the label (or ID); the
   * hover text is the definition (or the IRI). IRIs that lack a label or definition carry
   * data-ld-uri, so resolve() can fill them in.
   */
  ref(e, t, r = !0) {
    if (e.kind === "literal") return xe("span", { class: `${t} literal` }, e.value);
    if (e.kind === "bnode") return xe("span", { class: t }, "(anonymous)");
    const s = e.definition ?? e.value, a = this.model.anchors[Mn(e)];
    if (r && a) return xe("a", { class: t, href: `#${a}`, title: s }, this.name(e));
    if (!xi(e)) return xe("span", { class: t, title: s }, this.name(e));
    const f = { class: t, href: e.value, target: "_blank", rel: "noopener", title: s };
    return e.label && e.definition || (f["data-ld-uri"] = e.value, f["data-has-label"] = String(!!e.label), f["data-has-definition"] = String(!!e.definition)), xe("a", f, this.name(e));
  }
  types(e, t) {
    return e.types.length ? xe("span", { class: "types" }, ...e.types.map((r) => this.ref(r, `type ${t}`, !1))) : null;
  }
  itemList(e, t, r = "none recorded", s) {
    return e.length ? xe("ul", {}, ...e.map((a) => xe("li", {}, this.ref(a.node, "instance"), " ", this.types(a, t), s == null ? void 0 : s(a)))) : xe("span", { class: "none" }, r);
  }
  row(e, t) {
    return t ? [xe("dt", {}, e), xe("dd", {}, t)] : [];
  }
  optionalRow(e, t, r) {
    return t.length ? this.row(e, this.itemList(t, r)) : [];
  }
  card(e) {
    const t = [...e.started.map((s) => `started ${s}`), ...e.ended.map((s) => `ended ${s}`)], r = this.types(e, "activity-type") ?? xe("span", { class: "types" }, xe("span", { class: "type activity-type untyped" }, "no activity type"));
    return xe(
      "section",
      { class: "activity", id: e.anchor },
      xe("h2", {}, this.ref(e.node, "instance activity-name", !1)),
      r,
      t.length ? xe("p", { class: "times" }, t.join(" · ")) : null,
      xe(
        "dl",
        {},
        xe("dt", {}, "Agents"),
        xe("dd", {}, this.itemList(e.agents, "agent-type", "none recorded", this.agentExtra)),
        xe("dt", {}, "Used"),
        xe("dd", {}, this.itemList(e.used, "entity-type")),
        xe("dt", {}, "Generated"),
        xe("dd", {}, this.itemList(e.generated, "entity-type")),
        xe("dt", {}, "Previous activities"),
        xe("dd", {}, this.itemList(e.previous, "activity-type", "none")),
        xe("dt", {}, "Next activities"),
        xe("dd", {}, this.itemList(e.next, "activity-type", "none")),
        ...this.optionalRow("Steps", e.steps, "activity-type"),
        ...this.optionalRow("Part of", e.partOf, "activity-type"),
        ...this.optionalRow("Carries out plan step", e.planSteps, "entity-type")
      )
    );
  }
  render() {
    const e = this.model.activities.length, t = xe("span", {}, "loading…"), r = xe(
      "div",
      { class: "root" },
      xe(
        "p",
        { class: "summary" },
        `${e} activit${e === 1 ? "y" : "ies"}, in workflow order. Links open the definition of a term in a new tab; hover over a term for its definition.`
      ),
      ...e ? this.model.activities.map((a) => this.card(a)) : [xe("p", { class: "none" }, "This graph contains no PROV activities.")]
    ), s = xe(
      "footer",
      {},
      "Labels and definitions missing from the graph are retrieved with ",
      xe("a", { href: "https://github.com/ogcincubator/jsonld-ui-utils", target: "_blank", rel: "noopener" }, "jsonld-ui-utils"),
      " (",
      t,
      ")."
    );
    return r.append(s), this.container.appendChild(r), r.addEventListener("click", (a) => {
      var h, p, w;
      const f = (p = (h = a.target) == null ? void 0 : h.closest) == null ? void 0 : p.call(h, 'a[href^="#activity-"]');
      if (!f) return;
      a.preventDefault();
      const o = r.querySelector("#" + f.getAttribute("href").slice(1));
      o && (r.querySelectorAll(".highlight").forEach((S) => S.classList.remove("highlight")), o.classList.add("highlight"), (w = o.scrollIntoView) == null || w.call(o, { behavior: "smooth", block: "start" }));
    }), { resolve: (a) => this.resolve(r, t, a) };
  }
  async resolve(e, t, r) {
    const s = /* @__PURE__ */ new Map();
    if (e.querySelectorAll("[data-ld-uri]").forEach((o) => {
      const h = o.getAttribute("data-ld-uri");
      Dn(h) || s.set(h, [...s.get(h) ?? [], o]);
    }), !s.size)
      return t.textContent = "nothing left to look up", { resolved: 0, total: 0 };
    let a = 0, f = s.size;
    return await Promise.all([...s].map(async ([o, h]) => {
      h.forEach((p) => p.classList.add("resource-loading"));
      try {
        const p = await r(o);
        if (p != null && p.label || p != null && p.definition) {
          a++;
          for (const w of h)
            p.label && w.getAttribute("data-has-label") !== "true" && (w.textContent = p.label), p.definition && w.getAttribute("data-has-definition") !== "true" && (w.title = p.definition), w.classList.add("resource-resolved");
        } else
          h.forEach((w) => w.classList.add("resource-error"));
      } catch {
        h.forEach((p) => p.classList.add("resource-error"));
      } finally {
        h.forEach((p) => p.classList.remove("resource-loading")), --f === 0 && (t.textContent = `${a} of ${s.size} more terms resolved`);
      }
    })), { resolved: a, total: s.size };
  }
}
function Ti(l, e) {
  return new vi(l, e).render();
}
const Ni = `:host { display: block; }
.root { --activity: #1f5fa8; --entity: #2e7d4f; --agent: #8a4fb0; --muted: #666; --border: #d8dde3;
        font-family: system-ui, -apple-system, "Segoe UI", sans-serif; padding: .5rem 1rem 1rem;
        color: #1b1b1b; line-height: 1.45; }
.summary { color: var(--muted); margin-top: 0; }
.activity { border: 1px solid var(--border); border-left: 6px solid var(--activity);
            border-radius: 6px; padding: .9rem 1.1rem; margin: 1rem 0; }
.activity.highlight { box-shadow: 0 0 0 3px #e6eef8; }
h2 { font-size: 1.15rem; margin: 0 0 .4rem; }
h2 a, h2 span { color: inherit; text-decoration: none; }
h2 a:hover { text-decoration: underline; }
.types { display: inline-flex; flex-wrap: wrap; gap: .3rem; vertical-align: middle; }
.type { border-radius: 999px; padding: .1rem .6rem; font-size: .85rem; text-decoration: none;
        border: 1px solid currentColor; }
a.type:hover { text-decoration: underline; }
.activity-type { color: var(--activity); }
.entity-type { color: var(--entity); }
.agent-type { color: var(--agent); }
h2 + .types .type { background: var(--activity); color: #fff; border-color: var(--activity);
                    font-size: .95rem; font-weight: 600; padding: .2rem .75rem; }
.type.untyped { background: #888 !important; border-color: #888 !important; }
.type.literal { border-style: dashed; }
a.instance { color: var(--activity); }
.resource-loading { opacity: .6; }
.times { color: var(--muted); font-size: .85rem; margin: .4rem 0; }
dl { display: grid; grid-template-columns: 11rem 1fr; gap: .35rem 1rem; margin: .6rem 0 0; }
dt { font-weight: 600; color: #333; }
dd { margin: 0; }
dd ul { margin: 0; padding-left: 1.1rem; }
dd li { margin-bottom: .2rem; }
.none { color: var(--muted); font-style: italic; }
.qualifier { color: var(--muted); font-size: .9rem; }
footer { color: var(--muted); font-size: .8rem; margin-top: 2rem; }
@media (max-width: 40rem) { dl { grid-template-columns: 1fr; } }
`, yn = ["text/turtle", "text/anot+turtle"];
class hr {
  // The constructor must not throw on empty or null-content candidates: content may not be
  // resolved yet. Unparseable Turtle just means no match.
  constructor(e, t = {}) {
    qe(this, "model", null);
    this.context = t;
    for (const r of e ?? [])
      if (!(!r.content || !r.type || !yn.includes(r.type)))
        try {
          const s = Ii(r.content, { baseIRI: r.url ?? void 0 });
          if (!s.hasChainPredicates()) continue;
          const a = s.toModel();
          if (a.activities.length) {
            this.model = a;
            break;
          }
        } catch {
        }
  }
  matches() {
    return this.model !== null;
  }
  async render(e) {
    var f;
    if (!this.model) return;
    e.style.overflow = "auto";
    const t = e.shadowRoot ?? e.attachShadow({ mode: "open" });
    t.replaceChildren();
    const r = document.createElement("style");
    r.textContent = Ni, t.appendChild(r);
    const s = Ti(this.model, t), a = Ai(Ri((f = this.context) == null ? void 0 : f.viewerConfig));
    s.resolve(a).catch((o) => console.error("PROV activities: label lookup failed", o));
  }
}
qe(hr, "supportedTypes", yn), qe(hr, "viewName", "PROV activities"), qe(hr, "icon", "mdi-timeline-text-outline");
export {
  Ye as D,
  Pe as N,
  hr as P,
  Rn as a,
  yi as r
};
