(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [8863, 7632, 3971], {
        59503: function(e, t, n) {
            "use strict";
            n.d(t, {
                Z: function() {
                    return HOCs_withLoadingScreen
                }
            });
            var r = n(59499),
                o = n(92777),
                i = n(82262),
                a = n(10748),
                c = n(45959),
                u = n(63553),
                s = n(37247),
                l = n(67294),
                d = n(83971),
                f = n(85893),
                components_LoaderFullScreen = function(e) {
                    var t = e.open,
                        n = void 0 !== t && t;
                    return (0, l.useEffect)(function() {
                        return n ? document.body.classList.add("lock-body") : document.body.classList.remove("lock-body"),
                            function() {
                                document.body.classList.remove("lock-body")
                            }
                    }, [n]), (0, f.jsx)("div", {
                        className: "loader-full-screen ".concat(n ? "show" : ""),
                        children: (0, f.jsx)(d.Z, {})
                    })
                },
                p = n(73935);

            function ownKeys(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function _objectSpread(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? ownKeys(Object(n), !0).forEach(function(t) {
                        (0, r.Z)(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ownKeys(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }
            var HOCs_withLoadingScreen = function(e) {
                return function(t) {
                    (0, c.Z)(ComponentWrapped, t);
                    var n, r = (n = function() {
                        if ("undefined" == typeof Reflect || !Reflect.construct || Reflect.construct.sham) return !1;
                        if ("function" == typeof Proxy) return !0;
                        try {
                            return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {})), !0
                        } catch (e) {
                            return !1
                        }
                    }(), function() {
                        var e, t = (0, s.Z)(ComponentWrapped);
                        if (n) {
                            var r = (0, s.Z)(this).constructor;
                            e = Reflect.construct(t, arguments, r)
                        } else e = t.apply(this, arguments);
                        return (0, u.Z)(this, e)
                    });

                    function ComponentWrapped(e) {
                        var t;
                        return (0, o.Z)(this, ComponentWrapped), (t = r.call(this, e)).state = {
                            open: !1
                        }, t.showLoading = t.showLoading.bind((0, a.Z)(t)), t.closeLoading = t.closeLoading.bind((0, a.Z)(t)), t
                    }
                    return (0, i.Z)(ComponentWrapped, [{
                        key: "showLoading",
                        value: function() {
                            this.setState({
                                open: !0
                            })
                        }
                    }, {
                        key: "closeLoading",
                        value: function() {
                            this.setState({
                                open: !1
                            })
                        }
                    }, {
                        key: "render",
                        value: function() {
                            return (0, f.jsxs)(l.Fragment, {
                                children: [this.state.open && p.createPortal((0, f.jsx)(components_LoaderFullScreen, {
                                    open: this.state.open
                                }), document.body), (0, f.jsx)(e, _objectSpread(_objectSpread({}, this.props), {}, {
                                    showLoading: this.showLoading,
                                    closeLoading: this.closeLoading
                                }))]
                            })
                        }
                    }]), ComponentWrapped
                }(l.Component)
            }
        },
        97632: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                default: function() {
                    return breadcrumb
                }
            });
            var r = n(4730),
                o = n(67294),
                i = n(50066).ZP.ul.withConfig({
                    displayName: "breadcrumbstyle__BreadCrumbContainer",
                    componentId: "sc-1u4g520-0"
                })(["background:#fff;margin:16px 0px;display:flex;width:100%;&.center{justify-content:center;}li{margin:0 5px;&:first-child{margin:0px;}&:last-child{margin:0px;overflow:hidden !important;text-overflow:ellipsis;display:-webkit-box;-moz-box-orient:vertical;-webkit-line-clamp:1;-webkit-box-orient:vertical;}:hover{color:red !important;cursor:pointer;a{color:red !important;cursor:pointer;}}}@media (max-width:990px){margin:16px 12px;p{text-align:justify;}ol{padding-left:12px;}li{&:last-child{width:210px;}}}"]),
                a = n(41664),
                c = n.n(a),
                u = n(71278),
                s = n(85893),
                l = ["data", "className"],
                breadcrumb = function(e) {
                    var t = e.data,
                        n = e.className;
                    (0, r.Z)(e, l);
                    var a = (0, u.G)("(max-width: 991px)");
                    return (0, s.jsx)(s.Fragment, {
                        children: a ? null : (0, s.jsx)(i, {
                            className: n,
                            children: null == t ? void 0 : t.map(function(e, t) {
                                return (0, s.jsx)(o.Fragment, {
                                    children: e.link ? (0, s.jsx)("li", {
                                        children: (0, s.jsx)(c(), {
                                            href: e.link,
                                            children: (0, s.jsx)("div", {
                                                children: e.name
                                            })
                                        })
                                    }, "li-".concat(t, "-").concat(Math.random())) : (0, s.jsx)("li", {
                                        children: e.name
                                    }, "nli-".concat(t, "-").concat(Math.random()))
                                }, t)
                            })
                        })
                    })
                }
        },
        83971: function(e, t, n) {
            "use strict";
            n.d(t, {
                Z: function() {
                    return circular_progress_loading
                }
            }), n(67294);
            var r = n(13e3),
                o = n.n(r),
                i = n(50066).ZP.div.withConfig({
                    displayName: "loadingstyle__LoadingBox",
                    componentId: "sc-jr6bp7-0"
                })(["&.loading{width:100%;display:flex;justify-content:center;img{width:100%;}}"]),
                a = n(85893),
                circular_progress_loading = function() {
                    return (0, a.jsx)(a.Fragment, {
                        children: (0, a.jsx)(i, {
                            className: "loading",
                            children: (0, a.jsx)("img", {
                                style: {
                                    width: "40px"
                                },
                                src: o(),
                                alt: ""
                            })
                        })
                    })
                }
        },
        97780: function(e, t, n) {
            "use strict";
            var r = n(97632),
                o = n(68537),
                i = n(72852),
                a = n(36808),
                c = n.n(a),
                u = n(5152),
                s = n.n(u),
                l = n(11163),
                d = n(67294),
                f = n(50066),
                p = n(71278),
                m = n(85893),
                y = s()(function() {
                    return Promise.all([n.e(8968), n.e(6972)]).then(n.bind(n, 26972))
                }, {
                    ssr: !1,
                    loadableGenerated: {
                        webpack: function() {
                            return [26972]
                        }
                    }
                }),
                h = f.ZP.div.withConfig({
                    displayName: "customer__Wrapper",
                    componentId: "sc-1d7ixf0-0"
                })(["display:grid;grid-template-columns:320px 1fr;grid-gap:14px;margin-bottom:40px;@media screen and (max-width:991px){grid-template-columns:none;display:flex;}"]),
                g = f.ZP.div.withConfig({
                    displayName: "customer__ContainerChild",
                    componentId: "sc-1d7ixf0-1"
                })(["display:contents;@media screen and (max-width:991px){width:100vw;flex-direction:column;}"]);
            t.Z = function(e) {
                var t = e.children,
                    n = e.BreadCrumbData,
                    a = e.hideSideBar,
                    u = d.useContext(i.V),
                    s = u.authState.isAuthenticated;
                u.authDispatch;
                var f = (0, l.useRouter)(),
                    b = f.query,
                    v = b.slug;
                b.order;
                var x = (0, p.G)("(max-width: 991px)");
                return (0, d.useEffect)(function() {
                    setTimeout(function() {
                        s || (c().set(o.zk, f.asPath), f.replace("/login"))
                    }, 500)
                }, []), (0, m.jsxs)("div", {
                    style: {
                        padding: 10
                    },
                    children: [(0, m.jsx)(r.default, {
                        data: n
                    }), (0, m.jsxs)(h, {
                        children: [!a && (0, m.jsx)(y, {}), (!x || x && v) && (0, m.jsx)(g, {
                            children: t
                        })]
                    })]
                })
            }
        },
        14875: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                default: function() {
                    return w
                }
            });
            var r = n(59499),
                o = n(16835),
                i = n(67294),
                a = n(9631),
                c = n(97780),
                u = n(96486),
                s = n(59503),
                l = n(5152),
                d = n.n(l),
                f = n(83971),
                p = n(71278),
                m = n(68537),
                y = n(97091),
                loyalty_useGetLoyaltyInfo = function(e) {
                    var t = (0, i.useState)(null),
                        n = t[0],
                        r = t[1],
                        o = (0, i.useState)(null),
                        a = o[0],
                        c = o[1],
                        u = (0, i.useState)(!1),
                        s = u[0],
                        l = u[1],
                        refetch = function() {
                            var t = [y.Z.checkCustomerLoyalty({}), y.Z.getCustomerLoyaltyTier(e), y.Z.getCustomerBarcode({})];
                            l(!0), Promise.all(t).then(function(e) {
                                var t = (null == e ? void 0 : e[0].data.data) || {},
                                    n = (null == e ? void 0 : e[1].data.data) || {};
                                l(!1), r({
                                    resLoyaltyCheck: t,
                                    resTier: n
                                })
                            }).catch(function(e) {
                                c(e)
                            })
                        };
                    return (0, i.useEffect)(function() {
                        refetch()
                    }, [e]), [n, s, a, refetch]
                },
                h = n(85893);

            function ownKeys(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function _objectSpread(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? ownKeys(Object(n), !0).forEach(function(t) {
                        (0, r.Z)(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ownKeys(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }
            var g = d()(function() {
                    return Promise.all([n.e(1529), n.e(5869)]).then(n.bind(n, 25869))
                }, {
                    ssr: !1,
                    loadableGenerated: {
                        webpack: function() {
                            return [25869]
                        }
                    }
                }),
                b = d()(function() {
                    return Promise.all([n.e(4885), n.e(6076)]).then(n.bind(n, 16076))
                }, {
                    ssr: !1,
                    loadableGenerated: {
                        webpack: function() {
                            return [16076]
                        }
                    }
                }),
                v = d()(function() {
                    return Promise.all([n.e(4885), n.e(2189), n.e(9425)]).then(n.bind(n, 89425))
                }, {
                    ssr: !1,
                    loadableGenerated: {
                        webpack: function() {
                            return [89425]
                        }
                    }
                }),
                x = d()(function() {
                    return Promise.all([n.e(6005), n.e(1141), n.e(1877), n.e(6886), n.e(6996), n.e(5342), n.e(2869), n.e(2785)]).then(n.bind(n, 87058))
                }, {
                    ssr: !1,
                    loadableGenerated: {
                        webpack: function() {
                            return [87058]
                        }
                    }
                }),
                w = (0, s.Z)(i.memo(function(e) {
                    var t = (0, a.TL)(),
                        n = (0, i.useState)(!1),
                        r = n[0],
                        s = n[1],
                        l = (0, i.useState)({}),
                        d = l[0],
                        y = l[1],
                        w = (0, i.useState)({});
                    w[0], w[1];
                    var j = (0, p.G)("(max-width: 991px)");
                    (0, a.mr)(m.CD);
                    var Z = (0, i.useState)({
                            clubCode: "PLH",
                            reCall: 1
                        }),
                        C = Z[0],
                        k = Z[1],
                        O = loyalty_useGetLoyaltyInfo(C),
                        P = (0, o.Z)(O, 2),
                        S = P[0],
                        I = P[1],
                        _ = null == S ? void 0 : S.resLoyaltyCheck,
                        L = null == S ? void 0 : S.resTier;
                    return ((0, i.useEffect)(function() {
                        return t({
                                type: "SET_BREAD_CRUMB",
                                payload: {
                                    title: "T\xe0i khoản của t\xf4i"
                                }
                            }),
                            function() {}
                    }, []), (0, i.useEffect)(function() {
                        y(L)
                    }, [L]), I) ? (0, h.jsx)("div", {
                        style: {
                            paddingTop: "30px",
                            textAlign: "center",
                            minHeight: "300px"
                        },
                        children: (0, h.jsx)(f.Z, {})
                    }) : (0, h.jsxs)(i.Fragment, {
                        children: [j && (0, h.jsx)(i.Fragment, {
                            children: !(0, u.isEmpty)(L) || null != _ && _.isMember || r ? (0, h.jsx)(g, {
                                data: d
                            }) : (0, u.isEmpty)(null == _ ? void 0 : _.accumulatedInfors) ? (0, h.jsx)(x, {
                                onPassedVerification: function() {
                                    k(_objectSpread(_objectSpread({}, C), {}, {
                                        reCall: C.reCall + 1
                                    }))
                                }
                            }) : (0, h.jsxs)(i.Fragment, {
                                children: [(0, h.jsx)(b, {
                                    onSuccess: function() {
                                        s(!0)
                                    },
                                    firstRecord: null == _ ? void 0 : _.accumulatedInfors[0]
                                }), (0, h.jsx)(v, {
                                    dataHistory: null == _ ? void 0 : _.accumulatedInfors
                                })]
                            })
                        }), (0, h.jsx)(c.Z, {
                            hideSideBar: !1,
                            BreadCrumbData: [{
                                link: "/",
                                name: "Trang chủ"
                            }, {
                                link: "",
                                name: "/"
                            }, {
                                link: "",
                                name: "T\xe0i khoản"
                            }],
                            children: (0, h.jsx)("div", {})
                        })]
                    })
                }))
        },
        97091: function(e, t, n) {
            "use strict";
            var r = n(92777),
                o = n(82262),
                i = n(56142),
                a = n(53432),
                c = n(14285),
                u = n(17563),
                s = function() {
                    function CustomerService() {
                        (0, r.Z)(this, CustomerService)
                    }
                    return (0, o.Z)(CustomerService, [{
                        key: "getCustomerProfile",
                        value: function() {
                            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
                            return a.Z.get((0, i.rv)(e))
                        }
                    }, {
                        key: "updateCustomerProfile",
                        value: function(e) {
                            var t = e.version,
                                n = void 0 === t ? 1 : t,
                                r = e.body;
                            return a.Z.put((0, i.rv)(n), r)
                        }
                    }, {
                        key: "profileRequest",
                        value: function(e) {
                            return a.Z.post("as/api/plg/v1/otp/profile-request", e)
                        }
                    }, {
                        key: "verifyUserProfile",
                        value: function(e) {
                            return a.Z.post("as/api/plg/v1/verify-userprofile", e)
                        }
                    }, {
                        key: "getCustomerLoyaltyTier",
                        value: function(e) {
                            return a.Z.post("".concat(i.ZC), e)
                        }
                    }, {
                        key: "getCustomerLoyaltyBalance",
                        value: function(e) {
                            return a.Z.post("".concat(i.R_), e)
                        }
                    }, {
                        key: "getCustomerLoyaltyHistory",
                        value: function(e) {
                            return a.Z.post("".concat(i.iM), e)
                        }
                    }, {
                        key: "getCustomerBarcode",
                        value: function(e) {
                            return a.Z.post("".concat(i.fr), e)
                        }
                    }, {
                        key: "getCustomerRankHistoryChange",
                        value: function(e) {
                            var t = u.stringify((0, c.SJ)(e)),
                                n = "".concat(i.yV, "?").concat(t);
                            return a.Z.get(n)
                        }
                    }, {
                        key: "checkCustomerLoyalty",
                        value: function(e) {
                            var t = u.stringify((0, c.SJ)(e)),
                                n = "".concat(i.KE, "?").concat(t);
                            return a.Z.get(n)
                        }
                    }, {
                        key: "registerLoyalty",
                        value: function(e) {
                            return a.Z.post("".concat(i.X5), e)
                        }
                    }, {
                        key: "billVerification",
                        value: function(e) {
                            return a.Z.post("".concat(i.YL), e)
                        }
                    }, {
                        key: "getCustomerTierContent",
                        value: function() {
                            return a.Z.get("".concat(i.Si))
                        }
                    }, {
                        key: "getCustomerCard",
                        value: function(e) {
                            return a.Z.post("".concat(i.vl), e)
                        }
                    }, {
                        key: "updateCustomerCardStatus",
                        value: function(e) {
                            return a.Z.put("".concat(i.nd), e)
                        }
                    }, {
                        key: "updateCustomerDob",
                        value: function(e) {
                            var t = e.body;
                            return a.Z.post(i.Ev, t)
                        }
                    }, {
                        key: "registerWinMembership",
                        value: function(e) {
                            var t = e.body;
                            return a.Z.attachHeaderCommon("Authorization-API-Key", "pgBahjZdWQq5mu2M"), a.Z.post(i._P, t)
                        }
                    }, {
                        key: "getCustomerVoucherList",
                        value: function(e) {
                            var t = u.stringify((0, c.SJ)(e)),
                                n = "".concat(i.Fe, "?").concat(t);
                            return a.Z.get(n)
                        }
                    }, {
                        key: "getCustomerVoucherDetail",
                        value: function(e) {
                            return a.Z.get("".concat(i.qH, "/").concat(e))
                        }
                    }, {
                        key: "checkSecurity",
                        value: function() {
                            return a.Z.get(i.zh.CHECK_SECURITY)
                        }
                    }]), CustomerService
                }();
            t.Z = new s
        },
        55513: function(e, t, n) {
            (window.__NEXT_P = window.__NEXT_P || []).push(["/customer", function() {
                return n(14875)
            }])
        },
        13e3: function(e) {
            e.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz4KPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiBzdHlsZT0ibWFyZ2luOiBhdXRvOyBiYWNrZ3JvdW5kOiBub25lOyBkaXNwbGF5OiBibG9jazsgc2hhcGUtcmVuZGVyaW5nOiBhdXRvOyIgd2lkdGg9IjIwMHB4IiBoZWlnaHQ9IjIwMHB4IiB2aWV3Qm94PSIwIDAgMTAwIDEwMCIgcHJlc2VydmVBc3BlY3RSYXRpbz0ieE1pZFlNaWQiPgo8cGF0aCBkPSJNMTAgNTBBNDAgNDAgMCAwIDAgOTAgNTBBNDAgNDIgMCAwIDEgMTAgNTAiIGZpbGw9IiMwMDVhYWIiIHN0cm9rZT0ibm9uZSIgdHJhbnNmb3JtPSJyb3RhdGUoMTIzLjQ4NyA1MCA1MSkiPgogIDxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0icm90YXRlIiBkdXI9IjFzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIga2V5VGltZXM9IjA7MSIgdmFsdWVzPSIwIDUwIDUxOzM2MCA1MCA1MSI+PC9hbmltYXRlVHJhbnNmb3JtPgo8L3BhdGg+CjwhLS0gW2xkaW9dIGdlbmVyYXRlZCBieSBodHRwczovL2xvYWRpbmcuaW8vIC0tPjwvc3ZnPg=="
        },
        4730: function(e, t, n) {
            "use strict";

            function _objectWithoutProperties(e, t) {
                if (null == e) return {};
                var n, r, o = function(e, t) {
                    if (null == e) return {};
                    var n, r, o = {},
                        i = Object.keys(e);
                    for (r = 0; r < i.length; r++) n = i[r], t.indexOf(n) >= 0 || (o[n] = e[n]);
                    return o
                }(e, t);
                if (Object.getOwnPropertySymbols) {
                    var i = Object.getOwnPropertySymbols(e);
                    for (r = 0; r < i.length; r++) n = i[r], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (o[n] = e[n])
                }
                return o
            }
            n.d(t, {
                Z: function() {
                    return _objectWithoutProperties
                }
            })
        }
    },
    function(e) {
        e.O(0, [1664, 9774, 2888, 179], function() {
            return e(e.s = 55513)
        }), _N_E = e.O()
    }
]);