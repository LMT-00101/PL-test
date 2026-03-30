(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [4936, 8119], {
        8119: function(e, n, o) {
            "use strict";
            o.d(n, {
                B: function() {
                    return t
                },
                T1: function() {
                    return r
                },
                tU: function() {
                    return i
                },
                xR: function() {
                    return l
                },
                y: function() {
                    return u
                }
            });
            var i = "Kh\xf4ng t\xecm thấy bản ghi n\xe0o!",
                t = "Ph\xfac Long Coffee & Tea",
                l = "Số điện thoại kh\xf4ng đ\xfang. Vui l\xf2ng nhập lại",
                r = "Giao h\xe0ng",
                u = "Đến lấy"
        },
        32772: function(e, n, o) {
            "use strict";
            o.r(n);
            var i = o(67294),
                t = o(60737),
                l = o(8119),
                r = o(60376),
                u = o(9631),
                c = o(5152),
                a = o.n(c),
                d = o(59503),
                s = o(11163),
                f = o(66261),
                v = o(85893),
                m = a()(function() {
                    return Promise.all([o.e(4885), o.e(7017)]).then(o.bind(o, 67017))
                }, {
                    ssr: !1,
                    loadableGenerated: {
                        webpack: function() {
                            return [67017]
                        }
                    }
                }),
                h = a()(function() {
                    return Promise.all([o.e(4885), o.e(1664), o.e(5551), o.e(9402), o.e(4386), o.e(7463), o.e(9370)]).then(o.bind(o, 42743))
                }, {
                    ssr: !1,
                    loadableGenerated: {
                        webpack: function() {
                            return [42743]
                        }
                    }
                });
            n.default = (0, d.Z)(function(e) {
                e.deviceType, e.dataHomepage;
                var n = "Sản phẩm",
                    o = (0, i.useState)([]),
                    c = o[0],
                    a = o[1],
                    d = (0, u.mr)("menu"),
                    g = (0, s.useRouter)().query,
                    p = (0, u.TL)();
                return (0, i.useEffect)(function() {
                    p({
                        type: "SET_BREAD_CRUMB",
                        payload: {
                            title: n
                        }
                    })
                }, []), (0, i.useEffect)(function() {
                    var e;
                    if ((null == d ? void 0 : null === (e = d.menuProduct) || void 0 === e ? void 0 : e.length) > 0) {
                        var n = null == d ? void 0 : d.menuProduct,
                            o = (null == g ? void 0 : g.filter) || "",
                            i = n.filter(function(e) {
                                return e.seoName == o
                            });
                        1 == i.length && i[0].childrens.length > 0 ? a(i[0].childrens) : a(n)
                    }
                }, [d, null == g ? void 0 : g.filter]), (0, v.jsxs)(v.Fragment, {
                    children: [(0, v.jsx)(t.H, {
                        title: n,
                        description: l.B
                    }), (0, v.jsx)(r.PQ, {
                        children: (0, v.jsx)(r.Hz, {
                            children: (0, v.jsxs)(r.D9, {
                                children: [(0, v.jsx)(m, {
                                    menuProduct: c
                                }), null == c ? void 0 : c.map(function(e, n) {
                                    var o, i;
                                    return (0, v.jsx)(v.Fragment, {
                                        children: (null == e ? void 0 : null === (o = e.childrens) || void 0 === o ? void 0 : o.length) > 0 ? (0, v.jsx)(v.Fragment, {
                                            children: (0, v.jsx)(f.W_, {
                                                name: null == e ? void 0 : e.seoName,
                                                className: "element",
                                                id: null == e ? void 0 : e.seoName,
                                                children: null == e ? void 0 : null === (i = e.childrens) || void 0 === i ? void 0 : i.map(function(e, n) {
                                                    return (0, v.jsx)(h, {
                                                        categoryName: null == e ? void 0 : e.name,
                                                        categoryUrl: "/".concat(null == e ? void 0 : e.seoName),
                                                        categorySeo: null == e ? void 0 : e.seoName,
                                                        categoryDescription: null == e ? void 0 : e.description
                                                    }, null == e ? void 0 : e.seoName)
                                                })
                                            }, null == e ? void 0 : e.seoName)
                                        }) : (0, v.jsx)(h, {
                                            categoryName: null == e ? void 0 : e.name,
                                            categoryUrl: "/".concat(null == e ? void 0 : e.seoName),
                                            categorySeo: null == e ? void 0 : e.seoName,
                                            categoryDescription: null == e ? void 0 : e.description
                                        }, null == e ? void 0 : e.seoName)
                                    })
                                })]
                            })
                        })
                    })]
                })
            })
        },
        96980: function(e, n, o) {
            (window.__NEXT_P = window.__NEXT_P || []).push(["/product-list", function() {
                return o(32772)
            }])
        }
    },
    function(e) {
        e.O(0, [7863, 8517, 6770, 9774, 2888, 179], function() {
            return e(e.s = 96980)
        }), _N_E = e.O()
    }
]);