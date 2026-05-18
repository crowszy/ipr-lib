import { jsx as e, jsxs as t } from "react/jsx-runtime";
import { useId as n } from "react";
import './styles.css';var r = {
	root: "ipr_Button-module__root__Q2R8-",
	size_sm: "ipr_Button-module__size_sm__HNYkN",
	size_md: "ipr_Button-module__size_md__93Ufk",
	size_lg: "ipr_Button-module__size_lg__G92OI",
	variant_primary: "ipr_Button-module__variant_primary__tD5yM",
	variant_secondary: "ipr_Button-module__variant_secondary__-Ue-g",
	variant_ghost: "ipr_Button-module__variant_ghost__-ABin",
	variant_danger: "ipr_Button-module__variant_danger__9vCks",
	fullWidth: "ipr_Button-module__fullWidth__36oJT",
	loading: "ipr_Button-module__loading__EQAt2",
	label: "ipr_Button-module__label__UJ3Zt",
	slot: "ipr_Button-module__slot__NV-Vt"
};
//#endregion
//#region src/utils/classNames.ts
function i(...e) {
	return e.filter(Boolean).join(" ");
}
//#endregion
//#region src/components/Button/Button.tsx
function a(n) {
	let { variant: a = "primary", size: o = "md", loading: s = !1, fullWidth: c = !1, leftSlot: l, rightSlot: u, className: d, children: f, disabled: p, type: m = "button", ...h } = n, g = s || p, _ = i(r.root, r[`variant_${a}`], r[`size_${o}`], c && r.fullWidth, s && r.loading, d);
	return /* @__PURE__ */ t("button", {
		...h,
		type: m,
		className: _,
		disabled: g,
		"aria-busy": s || void 0,
		children: [
			l ? /* @__PURE__ */ e("span", {
				className: r.slot,
				children: l
			}) : null,
			/* @__PURE__ */ e("span", {
				className: r.label,
				children: f
			}),
			u ? /* @__PURE__ */ e("span", {
				className: r.slot,
				children: u
			}) : null
		]
	});
}
var o = {
	wrapper: "ipr_Input-module__wrapper__iHNUs",
	fullWidth: "ipr_Input-module__fullWidth__kWTRr",
	label: "ipr_Input-module__label__-OEBL",
	input: "ipr_Input-module__input__WjT81",
	size_sm: "ipr_Input-module__size_sm__N173e",
	size_md: "ipr_Input-module__size_md__MkPrY",
	size_lg: "ipr_Input-module__size_lg__8gt5P",
	invalid: "ipr_Input-module__invalid__VyrnA",
	helper: "ipr_Input-module__helper__7Vc-s",
	error: "ipr_Input-module__error__VLISa"
};
//#endregion
//#region src/components/Input/Input.tsx
function s(e, t) {
	return e === "number" ? t === "" ? NaN : Number(t) : t;
}
function c(r) {
	let { type: a = "text", size: c = "md", label: l, helperText: u, error: d, fullWidth: f = !1, onValueChange: p, onChange: m, className: h, id: g, ..._ } = r, v = n(), y = g ?? v, b = d || u ? `${y}-msg` : void 0, x = (e) => {
		m?.(e), p?.(s(a, e.target.value), e);
	};
	return /* @__PURE__ */ t("div", {
		className: i(o.wrapper, o[`size_${c}`], f && o.fullWidth, d && o.invalid, h),
		children: [
			l ? /* @__PURE__ */ e("label", {
				htmlFor: y,
				className: o.label,
				children: l
			}) : null,
			/* @__PURE__ */ e("input", {
				..._,
				id: y,
				type: a,
				className: o.input,
				"aria-invalid": d ? !0 : void 0,
				"aria-describedby": b,
				onChange: x
			}),
			d || u ? /* @__PURE__ */ e("span", {
				id: b,
				className: d ? o.error : o.helper,
				children: d ?? u
			}) : null
		]
	});
}
var l = {
	root: "ipr_Checkbox-module__root__mY3qk",
	disabled: "ipr_Checkbox-module__disabled__x7-eg",
	input: "ipr_Checkbox-module__input__2kt-h",
	box: "ipr_Checkbox-module__box__OCPee",
	size_sm: "ipr_Checkbox-module__size_sm__aR8Qr",
	size_md: "ipr_Checkbox-module__size_md__bC0KA",
	size_lg: "ipr_Checkbox-module__size_lg__8qI-I",
	invalid: "ipr_Checkbox-module__invalid__-Cs7q",
	label: "ipr_Checkbox-module__label__cwRtI",
	error: "ipr_Checkbox-module__error__E-bmD"
};
//#endregion
//#region src/components/Checkbox/Checkbox.tsx
function u(r) {
	let { label: a, labelColor: o, size: s = "md", error: c, onCheckedChange: u, onChange: d, className: f, id: p, disabled: m, ...h } = r, g = n(), _ = p ?? g, v = (e) => {
		d?.(e), u?.(e.target.checked, e);
	};
	return /* @__PURE__ */ t("label", {
		htmlFor: _,
		className: i(l.root, l[`size_${s}`], m && l.disabled, c && l.invalid, f),
		children: [
			/* @__PURE__ */ e("input", {
				...h,
				id: _,
				type: "checkbox",
				className: l.input,
				disabled: m,
				"aria-invalid": c ? !0 : void 0,
				onChange: v
			}),
			/* @__PURE__ */ e("span", {
				className: l.box,
				"aria-hidden": "true"
			}),
			a ? /* @__PURE__ */ e("span", {
				className: l.label,
				style: o ? { color: o } : void 0,
				children: a
			}) : null,
			c ? /* @__PURE__ */ e("span", {
				className: l.error,
				children: c
			}) : null
		]
	});
}
//#endregion
export { a as Button, u as Checkbox, c as Input };

//# sourceMappingURL=index.js.map