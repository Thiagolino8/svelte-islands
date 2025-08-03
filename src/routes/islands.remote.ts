import { prerender } from "$app/server";
import { render } from "svelte/server";

export const getComponentAsString = prerender("unchecked", async (props: { path: string; props?: Record<string, unknown> }) => {
	const component = await import(/* @vite-ignore */ props.path)
  return render(component.default, props)
}, {
  dynamic: true
})