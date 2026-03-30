"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7863], {
        7863: function(e, t, r) {
            let a, i, n, o, s;
            r.d(t, {
                Yz: function() {
                    return useTransition
                },
                q: function() {
                    return D
                }
            });
            var l, u = r(87462),
                d = r(63366),
                c = r(67294);
            let h = {
                arr: Array.isArray,
                obj: e => "[object Object]" === Object.prototype.toString.call(e),
                fun: e => "function" == typeof e,
                str: e => "string" == typeof e,
                num: e => "number" == typeof e,
                und: e => void 0 === e,
                nul: e => null === e,
                set: e => e instanceof Set,
                map: e => e instanceof Map,
                equ(e, t) {
                    let r;
                    if (typeof e != typeof t) return !1;
                    if (h.str(e) || h.num(e)) return e === t;
                    if (h.obj(e) && h.obj(t) && Object.keys(e).length + Object.keys(t).length === 0) return !0;
                    for (r in e)
                        if (!(r in t)) return !1;
                    for (r in t)
                        if (e[r] !== t[r]) return !1;
                    return !h.und(r) || e === t
                }
            };

            function useForceUpdate() {
                let e = (0, c.useState)(!1),
                    t = e[1],
                    r = (0, c.useCallback)(() => t(e => !e), []);
                return r
            }

            function withDefault(e, t) {
                return h.und(e) || h.nul(e) ? t : e
            }

            function toArray(e) {
                return h.und(e) ? [] : h.arr(e) ? e : [e]
            }

            function callProp(e) {
                for (var t = arguments.length, r = Array(t > 1 ? t - 1 : 0), a = 1; a < t; a++) r[a - 1] = arguments[a];
                return h.fun(e) ? e(...r) : e
            }

            function interpolateTo(e) {
                let t = function(e) {
                    e.to, e.from, e.config, e.onStart, e.onRest, e.onFrame, e.children, e.reset, e.reverse, e.force, e.immediate, e.delay, e.attach, e.destroyed, e.interpolateTo, e.ref, e.lazy;
                    let t = (0, d.Z)(e, ["to", "from", "config", "onStart", "onRest", "onFrame", "children", "reset", "reverse", "force", "immediate", "delay", "attach", "destroyed", "interpolateTo", "ref", "lazy"]);
                    return t
                }(e);
                if (h.und(t)) return (0, u.Z)({
                    to: t
                }, e);
                let r = Object.keys(e).reduce((r, a) => h.und(t[a]) ? (0, u.Z)({}, r, {
                    [a]: e[a]
                }) : r, {});
                return (0, u.Z)({
                    to: t
                }, r)
            }
            let Animated = class Animated {
                constructor() {
                    this.payload = void 0, this.children = []
                }
                getAnimatedValue() {
                    return this.getValue()
                }
                getPayload() {
                    return this.payload || this
                }
                attach() {}
                detach() {}
                getChildren() {
                    return this.children
                }
                addChild(e) {
                    0 === this.children.length && this.attach(), this.children.push(e)
                }
                removeChild(e) {
                    let t = this.children.indexOf(e);
                    this.children.splice(t, 1), 0 === this.children.length && this.detach()
                }
            };
            let AnimatedArray = class AnimatedArray extends Animated {
                constructor() {
                    super(...arguments), this.payload = [], this.attach = () => this.payload.forEach(e => e instanceof Animated && e.addChild(this)), this.detach = () => this.payload.forEach(e => e instanceof Animated && e.removeChild(this))
                }
            };
            let AnimatedObject = class AnimatedObject extends Animated {
                constructor() {
                    super(...arguments), this.payload = {}, this.attach = () => Object.values(this.payload).forEach(e => e instanceof Animated && e.addChild(this)), this.detach = () => Object.values(this.payload).forEach(e => e instanceof Animated && e.removeChild(this))
                }
                getValue(e) {
                    void 0 === e && (e = !1);
                    let t = {};
                    for (let r in this.payload) {
                        let a = this.payload[r];
                        (!e || a instanceof Animated) && (t[r] = a instanceof Animated ? a[e ? "getAnimatedValue" : "getValue"]() : a)
                    }
                    return t
                }
                getAnimatedValue() {
                    return this.getValue(!0)
                }
            };
            let requestFrame = e => "undefined" != typeof window ? window.requestAnimationFrame(e) : -1,
                now = () => Date.now(),
                animatedApi = e => e.current;
            let AnimatedProps = class AnimatedProps extends AnimatedObject {
                constructor(e, t) {
                    super(), this.update = void 0, this.payload = e.style ? (0, u.Z)({}, e, {
                        style: o(e.style)
                    }) : e, this.update = t, this.attach()
                }
            };
            let isFunctionComponent = e => h.fun(e) && !(e.prototype instanceof c.Component),
                p = !1,
                f = new Set,
                update = () => {
                    if (!p) return !1;
                    let e = now();
                    for (let t of f) {
                        let r = !1;
                        for (let a = 0; a < t.configs.length; a++) {
                            let i, n, o = t.configs[a];
                            for (let t = 0; t < o.animatedValues.length; t++) {
                                let a = o.animatedValues[t];
                                if (a.done) continue;
                                let s = o.fromValues[t],
                                    l = o.toValues[t],
                                    u = a.lastPosition,
                                    d = l instanceof Animated,
                                    c = Array.isArray(o.initialVelocity) ? o.initialVelocity[t] : o.initialVelocity;
                                if (d && (l = l.getValue()), o.immediate || "string" == typeof s || "string" == typeof l) {
                                    a.setValue(l), a.done = !0;
                                    continue
                                }
                                if (void 0 !== o.duration) u = s + o.easing((e - a.startTime) / o.duration) * (l - s), i = e >= a.startTime + o.duration;
                                else if (o.decay) u = s + c / (1 - .998) * (1 - Math.exp(-(1 - .998) * (e - a.startTime))), (i = .1 > Math.abs(a.lastPosition - u)) && (l = u);
                                else {
                                    n = void 0 !== a.lastTime ? a.lastTime : e, c = void 0 !== a.lastVelocity ? a.lastVelocity : o.initialVelocity, e > n + 64 && (n = e);
                                    let t = Math.floor(e - n);
                                    for (let e = 0; e < t; ++e) {
                                        let e = (-o.tension * (u - l) + -o.friction * c) / o.mass;
                                        c += 1 * e / 1e3, u += 1 * c / 1e3
                                    }
                                    let r = !!o.clamp && 0 !== o.tension && (s < l ? u > l : u < l),
                                        d = Math.abs(c) <= o.precision,
                                        h = 0 === o.tension || Math.abs(l - u) <= o.precision;
                                    i = r || d && h, a.lastVelocity = c, a.lastTime = e
                                }
                                d && !o.toValues[t].done && (i = !1), i ? (a.value !== l && (u = l), a.done = !0) : r = !0, a.setValue(u), a.lastPosition = u
                            }
                            t.props.onFrame && (t.values[o.name] = o.interpolation.getValue())
                        }
                        t.props.onFrame && t.props.onFrame(t.values), r || (f.delete(t), t.stop(!0))
                    }
                    return f.size ? s ? s() : requestFrame(update) : p = !1, p
                },
                start = e => {
                    f.has(e) || f.add(e), p || (p = !0, s ? requestFrame(s) : requestFrame(update))
                },
                stop = e => {
                    f.has(e) && f.delete(e)
                };

            function createInterpolator(e, t, r) {
                if ("function" == typeof e) return e;
                if (Array.isArray(e)) return createInterpolator({
                    range: e,
                    output: t,
                    extrapolate: r
                });
                if (n && "string" == typeof e.output[0]) return n(e);
                let a = e.output,
                    i = e.range || [0, 1],
                    o = e.extrapolateLeft || e.extrapolate || "extend",
                    s = e.extrapolateRight || e.extrapolate || "extend",
                    l = e.easing || (e => e);
                return t => {
                    let r = function(e, t) {
                        for (var r = 1; r < t.length - 1 && !(t[r] >= e); ++r);
                        return r - 1
                    }(t, i);
                    return function(e, t, r, a, i, n, o, s, l) {
                        let u = l ? l(e) : e;
                        if (u < t) {
                            if ("identity" === o) return u;
                            "clamp" === o && (u = t)
                        }
                        if (u > r) {
                            if ("identity" === s) return u;
                            "clamp" === s && (u = r)
                        }
                        return a === i ? a : t === r ? e <= t ? a : i : (t === -1 / 0 ? u = -u : r === 1 / 0 ? u -= t : u = (u - t) / (r - t), u = n(u), a === -1 / 0 ? u = -u : i === 1 / 0 ? u += a : u = u * (i - a) + a, u)
                    }(t, i[r], i[r + 1], a[r], a[r + 1], l, o, s, e.map)
                }
            }
            let AnimatedInterpolation = class AnimatedInterpolation extends AnimatedArray {
                constructor(e, t, r, a) {
                    super(), this.calc = void 0, this.payload = e instanceof AnimatedArray && !(e instanceof AnimatedInterpolation) ? e.getPayload() : Array.isArray(e) ? e : [e], this.calc = createInterpolator(t, r, a)
                }
                getValue() {
                    return this.calc(...this.payload.map(e => e.getValue()))
                }
                updateConfig(e, t, r) {
                    this.calc = createInterpolator(e, t, r)
                }
                interpolate(e, t, r) {
                    return new AnimatedInterpolation(this, e, t, r)
                }
            };
            let AnimatedValue = class AnimatedValue extends Animated {
                constructor(e) {
                    var t;
                    super(), t = this, this.animatedStyles = new Set, this.value = void 0, this.startPosition = void 0, this.lastPosition = void 0, this.lastVelocity = void 0, this.startTime = void 0, this.lastTime = void 0, this.done = !1, this.setValue = function(e, r) {
                        void 0 === r && (r = !0), t.value = e, r && t.flush()
                    }, this.value = e, this.startPosition = e, this.lastPosition = e
                }
                flush() {
                    0 === this.animatedStyles.size && function addAnimatedStyles(e, t) {
                        "update" in e ? t.add(e) : e.getChildren().forEach(e => addAnimatedStyles(e, t))
                    }(this, this.animatedStyles), this.animatedStyles.forEach(e => e.update())
                }
                clearStyles() {
                    this.animatedStyles.clear()
                }
                getValue() {
                    return this.value
                }
                interpolate(e, t, r) {
                    return new AnimatedInterpolation(this, e, t, r)
                }
            };
            let AnimatedValueArray = class AnimatedValueArray extends AnimatedArray {
                constructor(e) {
                    super(), this.payload = e.map(e => new AnimatedValue(e))
                }
                setValue(e, t) {
                    void 0 === t && (t = !0), Array.isArray(e) ? e.length === this.payload.length && e.forEach((e, r) => this.payload[r].setValue(e, t)) : this.payload.forEach(r => r.setValue(e, t))
                }
                getValue() {
                    return this.payload.map(e => e.getValue())
                }
                interpolate(e, t) {
                    return new AnimatedInterpolation(this, e, t)
                }
            };
            let m = 0;
            let Controller = class Controller {
                constructor() {
                    this.id = void 0, this.idle = !0, this.hasChanged = !1, this.guid = 0, this.local = 0, this.props = {}, this.merged = {}, this.animations = {}, this.interpolations = {}, this.values = {}, this.configs = [], this.listeners = [], this.queue = [], this.localQueue = void 0, this.getValues = () => this.interpolations, this.id = m++
                }
                update(e) {
                    if (!e) return this;
                    let t = interpolateTo(e),
                        r = t.delay,
                        a = void 0 === r ? 0 : r,
                        i = t.to,
                        n = (0, d.Z)(t, ["delay", "to"]);
                    if (h.arr(i) || h.fun(i)) this.queue.push((0, u.Z)({}, n, {
                        delay: a,
                        to: i
                    }));
                    else if (i) {
                        let e = {};
                        Object.entries(i).forEach(t => {
                            let r = t[0],
                                i = t[1],
                                o = (0, u.Z)({
                                    to: {
                                        [r]: i
                                    },
                                    delay: callProp(a, r)
                                }, n),
                                s = e[o.delay] && e[o.delay].to;
                            e[o.delay] = (0, u.Z)({}, e[o.delay], o, {
                                to: (0, u.Z)({}, s, o.to)
                            })
                        }), this.queue = Object.values(e)
                    }
                    return this.queue = this.queue.sort((e, t) => e.delay - t.delay), this.diff(n), this
                }
                start(e) {
                    if (this.queue.length) {
                        this.idle = !1, this.localQueue && this.localQueue.forEach(e => {
                            let t = e.from,
                                r = void 0 === t ? {} : t,
                                a = e.to,
                                i = void 0 === a ? {} : a;
                            h.obj(r) && (this.merged = (0, u.Z)({}, r, this.merged)), h.obj(i) && (this.merged = (0, u.Z)({}, this.merged, i))
                        });
                        let t = this.local = ++this.guid,
                            r = this.localQueue = this.queue;
                        this.queue = [], r.forEach((a, i) => {
                            let n = a.delay,
                                o = (0, d.Z)(a, ["delay"]),
                                cb = a => {
                                    i === r.length - 1 && t === this.guid && a && (this.idle = !0, this.props.onRest && this.props.onRest(this.merged)), e && e()
                                },
                                s = h.arr(o.to) || h.fun(o.to);
                            n ? setTimeout(() => {
                                t === this.guid && (s ? this.runAsync(o, cb) : this.diff(o).start(cb))
                            }, n) : s ? this.runAsync(o, cb) : this.diff(o).start(cb)
                        })
                    } else h.fun(e) && this.listeners.push(e), this.props.onStart && this.props.onStart(), start(this);
                    return this
                }
                stop(e) {
                    return this.listeners.forEach(t => t(e)), this.listeners = [], this
                }
                pause(e) {
                    return this.stop(!0), e && stop(this), this
                }
                runAsync(e, t) {
                    var r = this;
                    e.delay;
                    let a = (0, d.Z)(e, ["delay"]),
                        i = this.local,
                        n = Promise.resolve(void 0);
                    if (h.arr(a.to))
                        for (let e = 0; e < a.to.length; e++) {
                            let t = e,
                                r = (0, u.Z)({}, a, interpolateTo(a.to[t]));
                            h.arr(r.config) && (r.config = r.config[t]), n = n.then(() => {
                                if (i === this.guid) return new Promise(e => this.diff(r).start(e))
                            })
                        } else if (h.fun(a.to)) {
                            let e, t = 0;
                            n = n.then(() => a.to(r => {
                                let n = (0, u.Z)({}, a, interpolateTo(r));
                                if (h.arr(n.config) && (n.config = n.config[t]), t++, i === this.guid) return e = new Promise(e => this.diff(n).start(e))
                            }, function(e) {
                                return void 0 === e && (e = !0), r.stop(e)
                            }).then(() => e))
                        }
                    n.then(t)
                }
                diff(e) {
                    this.props = (0, u.Z)({}, this.props, e);
                    let t = this.props,
                        r = t.from,
                        a = void 0 === r ? {} : r,
                        o = t.to,
                        s = void 0 === o ? {} : o,
                        l = t.config,
                        d = void 0 === l ? {} : l,
                        c = t.reverse,
                        p = t.attach,
                        f = t.reset,
                        m = t.immediate;
                    if (c) {
                        var g = [s, a];
                        a = g[0], s = g[1]
                    }
                    this.merged = (0, u.Z)({}, a, this.merged, s), this.hasChanged = !1;
                    let y = p && p(this);
                    if (this.animations = Object.entries(this.merged).reduce((e, t) => {
                            let r = t[0],
                                o = t[1],
                                s = e[r] || {},
                                l = h.num(o),
                                c = h.str(o) && !o.startsWith("#") && !/\d/.test(o) && !i[o],
                                p = h.arr(o),
                                g = !l && !p && !c,
                                b = h.und(a[r]) ? o : a[r],
                                v = l || p ? o : c ? o : 1,
                                A = callProp(d, r);
                            y && (v = y.animations[r].parent);
                            let k = s.parent,
                                w = s.interpolation,
                                V = toArray(y ? v.getPayload() : v),
                                x, P = o;
                            g && (P = n({
                                range: [0, 1],
                                output: [o, o]
                            })(1));
                            let Z = w && w.getValue(),
                                C = h.und(k),
                                E = !C && s.animatedValues.some(e => !e.done),
                                O = !h.equ(P, Z),
                                S = !h.equ(P, s.previous),
                                F = !h.equ(A, s.config);
                            if (f || S && O || F) {
                                if (l || c) k = w = s.parent || new AnimatedValue(b);
                                else if (p) k = w = s.parent || new AnimatedValueArray(b);
                                else if (g) {
                                    let e = s.interpolation && s.interpolation.calc(s.parent.value);
                                    e = void 0 === e || f ? b : e, s.parent ? (k = s.parent).setValue(0, !1) : k = new AnimatedValue(0);
                                    let t = {
                                        output: [e, o]
                                    };
                                    s.interpolation ? (w = s.interpolation, s.interpolation.updateConfig(t)) : w = k.interpolate(t)
                                }
                                return V = toArray(y ? v.getPayload() : v), x = toArray(k.getPayload()), f && !g && k.setValue(b, !1), this.hasChanged = !0, x.forEach(e => {
                                    e.startPosition = e.value, e.lastPosition = e.value, e.lastVelocity = E ? e.lastVelocity : void 0, e.lastTime = E ? e.lastTime : void 0, e.startTime = now(), e.done = !1, e.animatedStyles.clear()
                                }), callProp(m, r) && k.setValue(g ? v : o, !1), (0, u.Z)({}, e, {
                                    [r]: (0, u.Z)({}, s, {
                                        name: r,
                                        parent: k,
                                        interpolation: w,
                                        animatedValues: x,
                                        toValues: V,
                                        previous: P,
                                        config: A,
                                        fromValues: toArray(k.getValue()),
                                        immediate: callProp(m, r),
                                        initialVelocity: withDefault(A.velocity, 0),
                                        clamp: withDefault(A.clamp, !1),
                                        precision: withDefault(A.precision, .01),
                                        tension: withDefault(A.tension, 170),
                                        friction: withDefault(A.friction, 26),
                                        mass: withDefault(A.mass, 1),
                                        duration: A.duration,
                                        easing: withDefault(A.easing, e => e),
                                        decay: A.decay
                                    })
                                })
                            }
                            return O ? e : (g && (k.setValue(1, !1), w.updateConfig({
                                output: [P, P]
                            })), k.done = !0, this.hasChanged = !0, (0, u.Z)({}, e, {
                                [r]: (0, u.Z)({}, e[r], {
                                    previous: P
                                })
                            }))
                        }, this.animations), this.hasChanged)
                        for (let e in this.configs = Object.values(this.animations), this.values = {}, this.interpolations = {}, this.animations) this.interpolations[e] = this.animations[e].interpolation, this.values[e] = this.animations[e].interpolation.getValue();
                    return this
                }
                destroy() {
                    this.stop(), this.props = {}, this.merged = {}, this.animations = {}, this.interpolations = {}, this.values = {}, this.configs = [], this.local = 0
                }
            };
            let g = 0,
                y = "enter",
                b = "leave",
                v = "update",
                mapKeys = (e, t) => ("function" == typeof t ? e.map(t) : toArray(t)).map(String),
                get = e => {
                    let t = e.items,
                        r = e.keys,
                        a = void 0 === r ? e => e : r,
                        i = (0, d.Z)(e, ["items", "keys"]);
                    return t = toArray(void 0 !== t ? t : null), (0, u.Z)({
                        items: t,
                        keys: mapKeys(t, a)
                    }, i)
                };

            function useTransition(e, t, r) {
                let a = (0, u.Z)({
                        items: e,
                        keys: t || (e => e)
                    }, r),
                    i = get(a),
                    n = i.lazy,
                    o = void 0 !== n && n,
                    s = (i.unique, i.reset),
                    l = void 0 !== s && s,
                    h = (i.enter, i.leave, i.update, i.onDestroyed),
                    p = (i.keys, i.items, i.onFrame),
                    f = i.onRest,
                    m = i.onStart,
                    A = i.ref,
                    k = (0, d.Z)(i, ["lazy", "unique", "reset", "enter", "leave", "update", "onDestroyed", "keys", "items", "onFrame", "onRest", "onStart", "ref"]),
                    w = useForceUpdate(),
                    V = (0, c.useRef)(!1),
                    x = (0, c.useRef)({
                        mounted: !1,
                        first: !0,
                        deleted: [],
                        current: {},
                        transitions: [],
                        prevProps: {},
                        paused: !!a.ref,
                        instances: !V.current && new Map,
                        forceUpdate: w
                    });
                return (0, c.useImperativeHandle)(a.ref, () => ({
                    start: () => Promise.all(Array.from(x.current.instances).map(e => {
                        let t = e[1];
                        return new Promise(e => t.start(e))
                    })),
                    stop: e => Array.from(x.current.instances).forEach(t => t[1].stop(e)),
                    get controllers() {
                        return Array.from(x.current.instances).map(e => e[1])
                    }
                })), x.current = function(e, t) {
                    let r = e.first,
                        a = e.prevProps,
                        i = (0, d.Z)(e, ["first", "prevProps"]),
                        n = get(t),
                        o = n.items,
                        s = n.keys,
                        l = n.initial,
                        c = n.from,
                        h = n.enter,
                        p = n.leave,
                        f = n.update,
                        m = n.trail,
                        A = void 0 === m ? 0 : m,
                        k = n.unique,
                        w = n.config,
                        V = n.order,
                        x = void 0 === V ? [y, b, v] : V,
                        P = get(a),
                        Z = P.keys,
                        C = P.items,
                        E = (0, u.Z)({}, i.current),
                        O = [...i.deleted],
                        S = Object.keys(E),
                        F = new Set(S),
                        q = new Set(s),
                        T = s.filter(e => !F.has(e)),
                        j = i.transitions.filter(e => !e.destroyed && !q.has(e.originalKey)).map(e => e.originalKey),
                        R = s.filter(e => F.has(e)),
                        I = -A;
                    for (; x.length;) {
                        let e = x.shift();
                        switch (e) {
                            case y:
                                T.forEach((e, t) => {
                                    k && O.find(t => t.originalKey === e) && (O = O.filter(t => t.originalKey !== e));
                                    let a = s.indexOf(e),
                                        i = o[a],
                                        n = r && void 0 !== l ? "initial" : y;
                                    E[e] = {
                                        slot: n,
                                        originalKey: e,
                                        key: k ? String(e) : g++,
                                        item: i,
                                        trail: I += A,
                                        config: callProp(w, i, n),
                                        from: callProp(r && void 0 !== l ? l || {} : c, i),
                                        to: callProp(h, i)
                                    }
                                });
                                break;
                            case b:
                                j.forEach(e => {
                                    let t = Z.indexOf(e),
                                        r = C[t];
                                    O.unshift((0, u.Z)({}, E[e], {
                                        slot: b,
                                        destroyed: !0,
                                        left: Z[Math.max(0, t - 1)],
                                        right: Z[Math.min(Z.length, t + 1)],
                                        trail: I += A,
                                        config: callProp(w, r, b),
                                        to: callProp(p, r)
                                    })), delete E[e]
                                });
                                break;
                            case v:
                                R.forEach(e => {
                                    let t = s.indexOf(e),
                                        r = o[t];
                                    E[e] = (0, u.Z)({}, E[e], {
                                        item: r,
                                        slot: v,
                                        trail: I += A,
                                        config: callProp(w, r, v),
                                        to: callProp(f, r)
                                    })
                                })
                        }
                    }
                    let M = s.map(e => E[e]);
                    return O.forEach(e => {
                        let t, r = e.left,
                            a = (e.right, (0, d.Z)(e, ["left", "right"])); - 1 !== (t = M.findIndex(e => e.originalKey === r)) && (t += 1), t = Math.max(0, t), M = [...M.slice(0, t), a, ...M.slice(t)]
                    }), (0, u.Z)({}, i, {
                        changed: T.length || j.length || R.length,
                        first: r && 0 === T.length,
                        transitions: M,
                        current: E,
                        deleted: O,
                        prevProps: t
                    })
                }(x.current, a), x.current.changed && x.current.transitions.forEach(e => {
                    let t = e.slot,
                        r = e.from,
                        a = e.to,
                        i = e.config,
                        n = e.trail,
                        s = e.key,
                        d = e.item;
                    x.current.instances.has(s) || x.current.instances.set(s, new Controller);
                    let c = x.current.instances.get(s),
                        g = (0, u.Z)({}, k, {
                            to: a,
                            from: r,
                            config: i,
                            ref: A,
                            onRest: r => {
                                if (x.current.mounted) {
                                    e.destroyed && (A || o || cleanUp(x, s), h && h(d));
                                    let a = Array.from(x.current.instances),
                                        i = a.some(e => !e[1].idle);
                                    !i && (A || o) && x.current.deleted.length > 0 && cleanUp(x), f && f(d, t, r)
                                }
                            },
                            onStart: m && (() => m(d, t)),
                            onFrame: p && (e => p(d, t, e)),
                            delay: n,
                            reset: l && t === y
                        });
                    c.update(g), x.current.paused || c.start()
                }), (0, c.useEffect)(() => (x.current.mounted = V.current = !0, () => {
                    x.current.mounted = V.current = !1, Array.from(x.current.instances).map(e => e[1].destroy()), x.current.instances.clear()
                }), []), x.current.transitions.map(e => {
                    let t = e.item,
                        r = e.slot,
                        a = e.key;
                    return {
                        item: t,
                        key: a,
                        state: r,
                        props: x.current.instances.get(a).getValues()
                    }
                })
            }

            function cleanUp(e, t) {
                let r = e.current.deleted;
                for (let a of r) {
                    let r = a.key,
                        filter = e => e.key !== r;
                    (h.und(t) || t === r) && (e.current.instances.delete(r), e.current.transitions = e.current.transitions.filter(filter), e.current.deleted = e.current.deleted.filter(filter))
                }
                e.current.forceUpdate()
            }
            let AnimatedStyle = class AnimatedStyle extends AnimatedObject {
                constructor(e) {
                    void 0 === e && (e = {}), super(), !e.transform || e.transform instanceof Animated || (e = a.transform(e)), this.payload = e
                }
            };
            let A = {
                    transparent: 0,
                    aliceblue: 4042850303,
                    antiquewhite: 4209760255,
                    aqua: 16777215,
                    aquamarine: 2147472639,
                    azure: 4043309055,
                    beige: 4126530815,
                    bisque: 4293182719,
                    black: 255,
                    blanchedalmond: 4293643775,
                    blue: 65535,
                    blueviolet: 2318131967,
                    brown: 2771004159,
                    burlywood: 3736635391,
                    burntsienna: 3934150143,
                    cadetblue: 1604231423,
                    chartreuse: 2147418367,
                    chocolate: 3530104575,
                    coral: 4286533887,
                    cornflowerblue: 1687547391,
                    cornsilk: 4294499583,
                    crimson: 3692313855,
                    cyan: 16777215,
                    darkblue: 35839,
                    darkcyan: 9145343,
                    darkgoldenrod: 3095792639,
                    darkgray: 2846468607,
                    darkgreen: 6553855,
                    darkgrey: 2846468607,
                    darkkhaki: 3182914559,
                    darkmagenta: 2332068863,
                    darkolivegreen: 1433087999,
                    darkorange: 4287365375,
                    darkorchid: 2570243327,
                    darkred: 2332033279,
                    darksalmon: 3918953215,
                    darkseagreen: 2411499519,
                    darkslateblue: 1211993087,
                    darkslategray: 793726975,
                    darkslategrey: 793726975,
                    darkturquoise: 13554175,
                    darkviolet: 2483082239,
                    deeppink: 4279538687,
                    deepskyblue: 12582911,
                    dimgray: 1768516095,
                    dimgrey: 1768516095,
                    dodgerblue: 512819199,
                    firebrick: 2988581631,
                    floralwhite: 4294635775,
                    forestgreen: 579543807,
                    fuchsia: 4278255615,
                    gainsboro: 3705462015,
                    ghostwhite: 4177068031,
                    gold: 4292280575,
                    goldenrod: 3668254975,
                    gray: 2155905279,
                    green: 8388863,
                    greenyellow: 2919182335,
                    grey: 2155905279,
                    honeydew: 4043305215,
                    hotpink: 4285117695,
                    indianred: 3445382399,
                    indigo: 1258324735,
                    ivory: 4294963455,
                    khaki: 4041641215,
                    lavender: 3873897215,
                    lavenderblush: 4293981695,
                    lawngreen: 2096890111,
                    lemonchiffon: 4294626815,
                    lightblue: 2916673279,
                    lightcoral: 4034953471,
                    lightcyan: 3774873599,
                    lightgoldenrodyellow: 4210742015,
                    lightgray: 3553874943,
                    lightgreen: 2431553791,
                    lightgrey: 3553874943,
                    lightpink: 4290167295,
                    lightsalmon: 4288707327,
                    lightseagreen: 548580095,
                    lightskyblue: 2278488831,
                    lightslategray: 2005441023,
                    lightslategrey: 2005441023,
                    lightsteelblue: 2965692159,
                    lightyellow: 4294959359,
                    lime: 16711935,
                    limegreen: 852308735,
                    linen: 4210091775,
                    magenta: 4278255615,
                    maroon: 2147483903,
                    mediumaquamarine: 1724754687,
                    mediumblue: 52735,
                    mediumorchid: 3126187007,
                    mediumpurple: 2473647103,
                    mediumseagreen: 1018393087,
                    mediumslateblue: 2070474495,
                    mediumspringgreen: 16423679,
                    mediumturquoise: 1221709055,
                    mediumvioletred: 3340076543,
                    midnightblue: 421097727,
                    mintcream: 4127193855,
                    mistyrose: 4293190143,
                    moccasin: 4293178879,
                    navajowhite: 4292783615,
                    navy: 33023,
                    oldlace: 4260751103,
                    olive: 2155872511,
                    olivedrab: 1804477439,
                    orange: 4289003775,
                    orangered: 4282712319,
                    orchid: 3664828159,
                    palegoldenrod: 4008225535,
                    palegreen: 2566625535,
                    paleturquoise: 2951671551,
                    palevioletred: 3681588223,
                    papayawhip: 4293907967,
                    peachpuff: 4292524543,
                    peru: 3448061951,
                    pink: 4290825215,
                    plum: 3718307327,
                    powderblue: 2967529215,
                    purple: 2147516671,
                    rebeccapurple: 1714657791,
                    red: 4278190335,
                    rosybrown: 3163525119,
                    royalblue: 1097458175,
                    saddlebrown: 2336560127,
                    salmon: 4202722047,
                    sandybrown: 4104413439,
                    seagreen: 780883967,
                    seashell: 4294307583,
                    sienna: 2689740287,
                    silver: 3233857791,
                    skyblue: 2278484991,
                    slateblue: 1784335871,
                    slategray: 1887473919,
                    slategrey: 1887473919,
                    snow: 4294638335,
                    springgreen: 16744447,
                    steelblue: 1182971135,
                    tan: 3535047935,
                    teal: 8421631,
                    thistle: 3636451583,
                    tomato: 4284696575,
                    turquoise: 1088475391,
                    violet: 4001558271,
                    wheat: 4125012991,
                    white: 4294967295,
                    whitesmoke: 4126537215,
                    yellow: 4294902015,
                    yellowgreen: 2597139199
                },
                k = "[-+]?\\d*\\.?\\d+",
                w = k + "%";

            function call() {
                for (var e = arguments.length, t = Array(e), r = 0; r < e; r++) t[r] = arguments[r];
                return "\\(\\s*(" + t.join(")\\s*,\\s*(") + ")\\s*\\)"
            }
            let V = RegExp("rgb" + call(k, k, k)),
                x = RegExp("rgba" + call(k, k, k, k)),
                P = RegExp("hsl" + call(k, w, w)),
                Z = RegExp("hsla" + call(k, w, w, k)),
                C = /^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
                E = /^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
                O = /^#([0-9a-fA-F]{6})$/,
                S = /^#([0-9a-fA-F]{8})$/;

            function hue2rgb(e, t, r) {
                return (r < 0 && (r += 1), r > 1 && (r -= 1), r < 1 / 6) ? e + (t - e) * 6 * r : r < .5 ? t : r < 2 / 3 ? e + (t - e) * (2 / 3 - r) * 6 : e
            }

            function hslToRgb(e, t, r) {
                let a = r < .5 ? r * (1 + t) : r + t - r * t,
                    i = 2 * r - a,
                    n = hue2rgb(i, a, e + 1 / 3),
                    o = hue2rgb(i, a, e),
                    s = hue2rgb(i, a, e - 1 / 3);
                return Math.round(255 * n) << 24 | Math.round(255 * o) << 16 | Math.round(255 * s) << 8
            }

            function parse255(e) {
                let t = parseInt(e, 10);
                return t < 0 ? 0 : t > 255 ? 255 : t
            }

            function parse360(e) {
                let t = parseFloat(e);
                return (t % 360 + 360) % 360 / 360
            }

            function parse1(e) {
                let t = parseFloat(e);
                return t < 0 ? 0 : t > 1 ? 255 : Math.round(255 * t)
            }

            function parsePercentage(e) {
                let t = parseFloat(e);
                return t < 0 ? 0 : t > 100 ? 1 : t / 100
            }

            function colorToRgba(e) {
                let t;
                let r = "number" == typeof e ? e >>> 0 === e && e >= 0 && e <= 4294967295 ? e : null : (t = O.exec(e)) ? parseInt(t[1] + "ff", 16) >>> 0 : A.hasOwnProperty(e) ? A[e] : (t = V.exec(e)) ? (parse255(t[1]) << 24 | parse255(t[2]) << 16 | parse255(t[3]) << 8 | 255) >>> 0 : (t = x.exec(e)) ? (parse255(t[1]) << 24 | parse255(t[2]) << 16 | parse255(t[3]) << 8 | parse1(t[4])) >>> 0 : (t = C.exec(e)) ? parseInt(t[1] + t[1] + t[2] + t[2] + t[3] + t[3] + "ff", 16) >>> 0 : (t = S.exec(e)) ? parseInt(t[1], 16) >>> 0 : (t = E.exec(e)) ? parseInt(t[1] + t[1] + t[2] + t[2] + t[3] + t[3] + t[4] + t[4], 16) >>> 0 : (t = P.exec(e)) ? (255 | hslToRgb(parse360(t[1]), parsePercentage(t[2]), parsePercentage(t[3]))) >>> 0 : (t = Z.exec(e)) ? (hslToRgb(parse360(t[1]), parsePercentage(t[2]), parsePercentage(t[3])) | parse1(t[4])) >>> 0 : null;
                if (null === r) return e;
                let a = (4278190080 & (r = r || 0)) >>> 24,
                    i = (16711680 & r) >>> 16,
                    n = (65280 & r) >>> 8,
                    o = (255 & r) / 255;
                return `rgba(${a}, ${i}, ${n}, ${o})`
            }
            let F = /[+\-]?(?:0|[1-9]\d*)(?:\.\d*)?(?:[eE][+\-]?\d+)?/g,
                q = /(#(?:[0-9a-f]{2}){2,4}|(#[0-9a-f]{3})|(rgb|hsl)a?\((-?\d+%?[,\s]+){2,3}\s*[\d\.]+%?\))/gi,
                T = RegExp(`(${Object.keys(A).join("|")})`, "g"),
                j = {
                    animationIterationCount: !0,
                    borderImageOutset: !0,
                    borderImageSlice: !0,
                    borderImageWidth: !0,
                    boxFlex: !0,
                    boxFlexGroup: !0,
                    boxOrdinalGroup: !0,
                    columnCount: !0,
                    columns: !0,
                    flex: !0,
                    flexGrow: !0,
                    flexPositive: !0,
                    flexShrink: !0,
                    flexNegative: !0,
                    flexOrder: !0,
                    gridRow: !0,
                    gridRowEnd: !0,
                    gridRowSpan: !0,
                    gridRowStart: !0,
                    gridColumn: !0,
                    gridColumnEnd: !0,
                    gridColumnSpan: !0,
                    gridColumnStart: !0,
                    fontWeight: !0,
                    lineClamp: !0,
                    lineHeight: !0,
                    opacity: !0,
                    order: !0,
                    orphans: !0,
                    tabSize: !0,
                    widows: !0,
                    zIndex: !0,
                    zoom: !0,
                    fillOpacity: !0,
                    floodOpacity: !0,
                    stopOpacity: !0,
                    strokeDasharray: !0,
                    strokeDashoffset: !0,
                    strokeMiterlimit: !0,
                    strokeOpacity: !0,
                    strokeWidth: !0
                },
                prefixKey = (e, t) => e + t.charAt(0).toUpperCase() + t.substring(1),
                R = ["Webkit", "Ms", "Moz", "O"];
            j = Object.keys(j).reduce((e, t) => (R.forEach(r => e[prefixKey(r, t)] = e[t]), e), j);
            let I = {};
            o = e => new AnimatedStyle(e), n = e => {
                let t = e.output.map(e => e.replace(q, colorToRgba)).map(e => e.replace(T, colorToRgba)),
                    r = t[0].match(F).map(() => []);
                t.forEach(e => {
                    e.match(F).forEach((e, t) => r[t].push(+e))
                });
                let a = t[0].match(F).map((t, a) => createInterpolator((0, u.Z)({}, e, {
                    output: r[a]
                })));
                return e => {
                    let r = 0;
                    return t[0].replace(F, () => a[r++](e)).replace(/rgba\(([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+)\)/gi, (e, t, r, a, i) => `rgba(${Math.round(t)}, ${Math.round(r)}, ${Math.round(a)}, ${i})`)
                }
            }, i = A, a = {
                fn: (e, t) => {
                    if (!e.nodeType || void 0 === e.setAttribute) return !1; {
                        let o = t.style,
                            s = t.children,
                            l = t.scrollTop,
                            u = t.scrollLeft,
                            c = (0, d.Z)(t, ["style", "children", "scrollTop", "scrollLeft"]),
                            h = "filter" === e.nodeName || e.parentNode && "filter" === e.parentNode.nodeName;
                        for (let t in void 0 !== l && (e.scrollTop = l), void 0 !== u && (e.scrollLeft = u), void 0 !== s && (e.textContent = s), o)
                            if (o.hasOwnProperty(t)) {
                                var r, a, i = 0 === t.indexOf("--"),
                                    n = (r = t, null == (a = o[t]) || "boolean" == typeof a || "" === a ? "" : i || "number" != typeof a || 0 === a || j.hasOwnProperty(r) && j[r] ? ("" + a).trim() : a + "px");
                                "float" === t && (t = "cssFloat"), i ? e.style.setProperty(t, n) : e.style[t] = n
                            }
                        for (let t in c) {
                            let r = h ? t : I[t] || (I[t] = t.replace(/([A-Z])/g, e => "-" + e.toLowerCase()));
                            void 0 !== e.getAttribute(r) && e.setAttribute(r, c[t])
                        }
                        return
                    }
                },
                transform: e => e
            };
            let M = (l = e => {
                    let t = (0, c.forwardRef)((t, r) => {
                        let i = useForceUpdate(),
                            n = (0, c.useRef)(!0),
                            o = (0, c.useRef)(null),
                            s = (0, c.useRef)(null),
                            l = (0, c.useCallback)(e => {
                                let t = o.current;
                                o.current = new AnimatedProps(e, () => {
                                    let e = !1;
                                    s.current && (e = a.fn(s.current, o.current.getAnimatedValue())), s.current && !1 !== e || i()
                                }), t && t.detach()
                            }, []);
                        (0, c.useEffect)(() => () => {
                            n.current = !1, o.current && o.current.detach()
                        }, []), (0, c.useImperativeHandle)(r, () => animatedApi(s, n, i)), l(t);
                        let p = o.current.getValue(),
                            f = (p.scrollTop, p.scrollLeft, (0, d.Z)(p, ["scrollTop", "scrollLeft"])),
                            m = isFunctionComponent(e) ? void 0 : e => s.current = (r && (h.fun(r) ? r(e) : h.obj(r) && (r.current = e)), e);
                        return c.createElement(e, (0, u.Z)({}, f, {
                            ref: m
                        }))
                    });
                    return t
                }, e => (h.arr(e) ? e : Object.keys(e)).reduce((e, t) => (e[t] = l(t), e), l)),
                D = M(["a", "abbr", "address", "area", "article", "aside", "audio", "b", "base", "bdi", "bdo", "big", "blockquote", "body", "br", "button", "canvas", "caption", "cite", "code", "col", "colgroup", "data", "datalist", "dd", "del", "details", "dfn", "dialog", "div", "dl", "dt", "em", "embed", "fieldset", "figcaption", "figure", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "i", "iframe", "img", "input", "ins", "kbd", "keygen", "label", "legend", "li", "link", "main", "map", "mark", "menu", "menuitem", "meta", "meter", "nav", "noscript", "object", "ol", "optgroup", "option", "output", "p", "param", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "script", "section", "select", "small", "source", "span", "strong", "style", "sub", "summary", "sup", "table", "tbody", "td", "textarea", "tfoot", "th", "thead", "time", "title", "tr", "track", "u", "ul", "var", "video", "wbr", "circle", "clipPath", "defs", "ellipse", "foreignObject", "g", "image", "line", "linearGradient", "mask", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "stop", "svg", "text", "tspan"])
        }
    }
]);