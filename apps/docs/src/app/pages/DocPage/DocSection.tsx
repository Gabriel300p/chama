import type { DocPageProps } from "./types";

/** Typography is scoped to the rich content supplied by each document. */
function DocSection({
	section,
}: {
	section: DocPageProps["sections"][number];
}) {
	return (
		<section
			id={section.id}
			className={`
  docs-section px-0 border-b [border-bottom-style:solid] border-b-(--border) [&_h2]:mb-6 [&_p_+_p]:mt-4 [&_div_+_p]:mt-4 [&_ul_+_p]:mt-4
  [&_p]:leading-[1.75] [&_a]:text-(--docs-link) [&_a]:underline [&_a]:underline-offset-4 [&_ul]:pl-5 [&_ul]:list-disc [&_li]:leading-[1.7]
  [&_code]:text-size-label [&_code]:wrap-anywhere [&_pre]:p-5 [&_pre]:bg-(--secondary) [&_pre]:whitespace-pre-wrap [&_pre]:wrap-anywhere
  [&_pre]:text-size-label [&_pre]:m-0 [&_figure:not([data-portrait])]:my-6 [&_figure:not([data-portrait])]:mx-0 [&_figcaption]:text-size-xs
  [&_figcaption]:leading-[1.6] [&_figcaption]:text-(--muted-foreground) [&_figcaption]:mt-3 max-760:[&_pre]:p-4 [&_.brand-display-sample]:font-[550]
  [&_.brand-display-sample]:text-size-[clamp(32px,_4vw,_52px)] [&_.brand-display-sample]:leading-[1.1]
  [&_.brand-display-sample]:font-[family-name:"Chama_Display",_sans-serif] [&_.brand-display-sample]:tracking-[-0.04em] [&_.brand-display-sample]:my-6
  [&_.brand-display-sample]:mx-0 [&_.brand-body-sample]:font-normal [&_.brand-body-sample]:text-size-title [&_.brand-body-sample]:leading-[1.4]
  [&_.brand-body-sample]:font-[family-name:"Manrope_Variable",_sans-serif] [&_.brand-body-sample]:my-6 [&_.brand-body-sample]:mx-0
  [&_.brand-download]:inline-flex [&_.brand-download]:items-center [&_.brand-download]:min-h-12 [&_.brand-download]:py-3.5 [&_.brand-download]:px-5
  [&_.brand-download]:rounded-lg [&_.brand-download]:bg-(--chama-ui-action-background) [&_.brand-download]:text-(--chama-ui-action-text)
  [&_.brand-download]:font-[650] [&_.brand-download]:no-underline [&_.brand-panel_figcaption]:text-inherit [&_.brand-symbol-row_figcaption]:text-inherit
  py-10 scroll-mt-27.5 [&:first-of-type]:border-t [&:first-of-type]:[border-top-style:solid] [&:first-of-type]:border-t-(--border)
  [&_h2]:text-size-[26px] [&_h2]:leading-tight [&_h2]:tracking-[-0.02em] [&_h2]:max-w-[32ch] [&_h3]:leading-[1.4] [&_p]:max-w-[76ch]
  [&_:where(p,_li,_td)]:wrap-break-word [&_ul:not([class])]:max-w-[76ch] [&_ol:not([class])]:max-w-[76ch] [&_li]:my-4 [&_pre]:rounded-lg
  [&_pre]:leading-[1.8] [&_figure]:min-w-0 [&_.docs-editorial-list]:list-none [&_.docs-editorial-list]:pl-0 max-760:py-8 max-760:[&_h2]:text-size-2xl
 `}
		>
			<h2 className="themed:font-brand-heading themed:font-display">
				{section.title}
			</h2>
			{section.content}
		</section>
	);
}
export { DocSection };
