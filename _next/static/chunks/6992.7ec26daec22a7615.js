"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [6992], {
        87123: function(e, t, i) {
            i.d(t, {
                M: function() {
                    return o
                },
                _: function() {
                    return r
                }
            });
            var n = i(50066),
                o = n.ZP.div.withConfig({
                    displayName: "searchstyle__HeaderSearchInput",
                    componentId: "sc-131jio1-0"
                })([".headerSearchInput{position:sticky;top:0;left:0;right:0;width:100%;height:62px;display:flex;align-items:center;z-index:1;overflow:hidden;background:#fff;.left,.right{width:15%;height:100%;display:flex;align-items:center;justify-content:center;font-size:22px;transition-duration:0.3s;position:relative;i{visibility:visible;opacity:1;transition-duration:0.3s;}&.province{width:fit-content;color:#fff;font-size:16px;line-height:20px;padding:0 12px;transition:none;i{font-size:20px;padding-right:2px;}.btn-location{height:40px;width:83px;border-radius:25px;}}.badge{display:block;position:absolute;z-index:1;top:10px;right:8px;width:16px;text-align:center;height:16px;line-height:16px;background-color:#eb1f3a;color:white;border-radius:50%;font-size:8px;transition-duration:0.2s;opacity:1;padding:0;}}.middle{flex-grow:1;position:relative;.iconSearch{position:absolute;font-size:21px;color:#b4b4b4;top:8px;left:8px;}.iconClear{position:absolute;right:0;top:2px;color:#006f3c;font-size:16px;width:36px;height:36px;text-align:center;line-height:36px;}input{width:100%;height:40px;background-color:#eceff1;border:1px solid #eceff1;border-radius:25px;padding-left:34px;padding-right:36px;overflow:hidden;outline:none;text-overflow:ellipsis;}input::-webkit-input-placeholder{font-size:14px;line-height:20px;opacity:0.7;}}&.bg-transparent{background-color:#eb1f3a;input{background-color:rgba(134,30,30,0.4);}input::-webkit-input-placeholder,.iconSearch{opacity:1;}}&.hideRight{.right{width:8px;pointer-events:none;i{visibility:hidden;opacity:0;transition-duration:0.3s;}.badge{opacity:0;}}}&.hideLeft{.left{width:12px;pointer-events:none;i{visibility:hidden;opacity:0;transition-duration:0.3s;}}}&.showLeft{background:#fff;.left{width:14%;pointer-events:visible;i{visibility:visible;opacity:1;transition-duration:0.3s;color:#006f3c;}}&.fixPosition{position:fixed;}}}"]),
                r = n.ZP.div.withConfig({
                    displayName: "searchstyle__SearchSuggestionModal",
                    componentId: "sc-131jio1-1"
                })([".searchSuggestionModal{background-color:#fff;position:fixed;top:62px !important;height:100vh;width:100%;left:0;right:0;z-index:1050;overflow:auto;&.show{display:block;}.suggestContent{height:100%;overflow-x:hidden;-webkit-overflow-scrolling:touch;flex-grow:1;margin-bottom:112px;background:#fff;}.white-background{flex-grow:1;height:100%;}}"])
        },
        56992: function(e, t, i) {
            i.r(t), i.d(t, {
                default: function() {
                    return search
                }
            });
            var n = i(59499),
                o = i(67294),
                r = i(87123),
                c = i(11163),
                s = i.n(c),
                a = i(9531),
                l = i(9631),
                d = i(86896),
                u = i(37639),
                h = i(51690),
                f = i(15152),
                p = i(87918),
                x = i(51860),
                g = i(50921),
                b = i(50278),
                v = i(99693),
                m = i(91909),
                y = i(85893),
                search_mobile = function(e) {
                    var t = e.loading,
                        i = e.suggestedProductData,
                        n = e.onClickItem,
                        r = void 0 === n ? function() {} : n,
                        s = e.isRefetch,
                        a = void 0 !== s && s;
                    (0, l.mr)("searchTerm"), (0, l.TL)();
                    var w = (0, c.useRouter)();
                    (0, d.Z)(), w.query;
                    var j = (0, o.useRef)(null),
                        k = (0, b.Z)().data,
                        C = (0, v.Z)(),
                        S = C.data,
                        N = C.pushKeyword,
                        _ = C.removeKeyword,
                        O = C.removeAll,
                        P = C.refetch,
                        z = (0, o.useState)(!1),
                        E = z[0],
                        Z = z[1],
                        onClickChip = function(e) {
                            onSubmitKeyword(e)
                        },
                        onSubmitKeyword = function(e) {
                            w.push("/search/".concat(e)), N(e), onCloseSearch()
                        },
                        onCloseSearch = function() {
                            Z(!1), r()
                        },
                        onClickProductLink = function(e) {
                            onCloseSearch(), w.push(e)
                        };
                    return (0, o.useEffect)(function() {
                        return function() {
                            clearTimeout(j.current)
                        }
                    }, []), (0, o.useEffect)(function() {
                        a && P()
                    }, [a]), (0, y.jsx)(u.Iu, {
                        children: i.length || t ? (0, y.jsx)(u.H0, {
                            children: (0, y.jsx)(f.L, {
                                style: {
                                    maxHeight: "90vh",
                                    overflowY: "auto"
                                },
                                children: t ? (0, y.jsx)(h.Z, {}) : i.map(function(e) {
                                    return (0, y.jsx)(m.I, {
                                        data: e,
                                        onClickProductLink: onClickProductLink
                                    }, e.id)
                                })
                            })
                        }) : (0, y.jsxs)(o.Fragment, {
                            children: [S && (0, y.jsxs)(u.ZL, {
                                children: [(0, y.jsxs)("div", {
                                    style: {
                                        display: "flex",
                                        justifyContent: "space-between"
                                    },
                                    children: [(0, y.jsx)(u.Dx, {
                                        children: "T\xecm kiếm gần đ\xe2y"
                                    }), (0, y.jsx)("div", {
                                        style: {
                                            fontSize: "12px",
                                            cursor: "pointer"
                                        },
                                        onClick: function() {
                                            O()
                                        },
                                        children: "X\xf3a tất cả"
                                    })]
                                }), null == S ? void 0 : S.map(function(e, t) {
                                    return t >= 4 && !E || t >= 10 ? null : (0, y.jsxs)("div", {
                                        className: "item",
                                        children: [(0, y.jsxs)("div", {
                                            className: "left",
                                            children: [(0, y.jsxs)("div", {
                                                className: "icon-refresh",
                                                onClick: function() {
                                                    return onClickChip(e.keyword)
                                                },
                                                children: [" ", (0, y.jsx)(x.Z, {})]
                                            }), (0, y.jsx)("div", {
                                                className: "keyword",
                                                onClick: function() {
                                                    return onClickChip(e.keyword)
                                                },
                                                children: e.keyword
                                            })]
                                        }), (0, y.jsx)("div", {
                                            className: "icon-delete",
                                            onClick: function() {
                                                _(e.keyword)
                                            },
                                            children: (0, y.jsx)(g.Z, {})
                                        })]
                                    }, t)
                                }), !E && S.length >= 5 && (0, y.jsx)("div", {
                                    className: "view-more",
                                    onClick: function() {
                                        Z(!0)
                                    },
                                    children: "Xem th\xeam"
                                })]
                            }), (0, y.jsxs)(u.ZV, {
                                children: [(0, y.jsx)(u.Dx, {
                                    children: "Từ kh\xf3a phổ biến"
                                }), k.map(function(e, t) {
                                    return (0, y.jsx)(p.Z, {
                                        color: "primary",
                                        label: e,
                                        variant: "default",
                                        size: "small",
                                        className: "chip-bg",
                                        clickable: !0,
                                        onClick: function() {
                                            return onClickChip(e)
                                        }
                                    }, t)
                                })]
                            })]
                        })
                    })
                },
                w = i(73255);

            function ownKeys(e, t) {
                var i = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), i.push.apply(i, n)
                }
                return i
            }

            function _objectSpread(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var i = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? ownKeys(Object(i), !0).forEach(function(t) {
                        (0, n.Z)(e, t, i[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(i)) : ownKeys(Object(i)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(i, t))
                    })
                }
                return e
            }
            var search = function(e) {
                e.className;
                var t = (0, l.mr)("userStore"),
                    i = (0, c.useRouter)(),
                    n = i.pathname;
                i.query;
                var d = (0, o.useRef)(null),
                    u = (0, o.useState)(""),
                    h = u[0],
                    f = u[1],
                    p = (0, o.useState)(0),
                    x = p[0],
                    g = p[1],
                    b = (0, o.useState)(!1),
                    m = b[0],
                    j = b[1],
                    k = (0, o.useState)(!1),
                    C = k[0],
                    S = k[1],
                    N = (0, o.useState)([]),
                    _ = N[0],
                    O = N[1],
                    P = (0, v.Z)(),
                    z = (P.data, P.pushKeyword),
                    E = (0, w.W)(n),
                    Z = (0, o.useState)({
                        storeCode: null == t ? void 0 : t.userStore,
                        search: "",
                        pageNumber: 1,
                        pageSize: 10
                    }),
                    L = Z[0],
                    T = Z[1],
                    I = (0, l.TL)(),
                    K = (0, o.useCallback)(function() {
                        return I({
                            type: "SET_STICKY"
                        })
                    }, [I]),
                    R = (0, o.useCallback)(function() {
                        return I({
                            type: "REMOVE_STICKY"
                        })
                    }, [I]),
                    closeSearchModal = function() {
                        j(!1), K(), f(""), document.body.style.overflow = "visible"
                    },
                    M = (0, o.useCallback)(function(e, t) {
                        S(!0), (0, a.A)(_objectSpread(_objectSpread({}, t), {}, {
                            search: e
                        })).then(function(e) {
                            e && O(null == e ? void 0 : e.data)
                        }).catch(function(e) {
                            console.log(e)
                        }).finally(function() {
                            return S(!1)
                        })
                    }, []);
                return (0, o.useEffect)(function() {
                    d && d.current && (m ? setTimeout(function() {
                        d.current.focus()
                    }, 100) : d.current.blur())
                }, [m]), (0, o.useEffect)(function() {
                    T(_objectSpread(_objectSpread({}, L), {}, {
                        storeCode: null == t ? void 0 : t.storeCode
                    }))
                }, [null == t ? void 0 : t.storeCode]), (0, y.jsxs)(y.Fragment, {
                    children: [(0, y.jsx)(r.M, {
                        children: (0, y.jsxs)("div", {
                            className: "headerSearchInput ".concat(m || !E ? "hideRight showLeft" : "hideLeft", " ").concat(m || E ? " fixPosition" : "", " "),
                            children: [(0, y.jsx)("div", {
                                className: "left",
                                onClick: function() {
                                    m ? closeSearchModal() : s().back()
                                },
                                children: (0, y.jsx)("i", {
                                    className: "back icon vns-Back-2"
                                })
                            }), (0, y.jsxs)("div", {
                                className: "middle",
                                children: [(0, y.jsx)("i", {
                                    className: "iconSearch icon vns-SEARCH"
                                }), (0, y.jsx)("input", {
                                    maxLength: 256,
                                    onKeyUp: function(e) {
                                        13 === e.keyCode && h && h.toString().trim() && (z(h), closeSearchModal(), s().push("/search/".concat(h)))
                                    },
                                    ref: d,
                                    onClick: function() {
                                        j(!0), R(), document.body.style.overflow = "hidden"
                                    },
                                    value: h || "",
                                    onChange: function(e) {
                                        x && clearTimeout(x);
                                        var t = e.target.value;
                                        f(t), g(setTimeout(function() {
                                            t ? M(t, L) : O([])
                                        }, 500))
                                    },
                                    type: "text",
                                    placeholder: "Bạn muốn mua g\xec h\xf4m nay..."
                                }), h && m && (0, y.jsx)("i", {
                                    className: "iconClear icon vns-Delete-GREY",
                                    onClick: function() {
                                        f(""), O([]), d.current.focus()
                                    }
                                })]
                            }), (0, y.jsx)("div", {
                                className: "right province"
                            })]
                        })
                    }), (0, y.jsx)(r._, {
                        children: (0, y.jsx)("div", {
                            className: "searchSuggestionModal ".concat(m ? "show" : "hidden"),
                            children: (0, y.jsx)("div", {
                                children: (0, y.jsx)("div", {
                                    className: "suggestContent",
                                    children: (0, y.jsx)(search_mobile, {
                                        loading: C,
                                        suggestedProductData: _,
                                        onClickItem: closeSearchModal,
                                        isRefetch: m
                                    })
                                })
                            })
                        })
                    })]
                })
            }
        }
    }
]);