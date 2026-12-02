/** Local images work in development and in a GitHub Pages project subfolder. */
export const cdn = (src: string, _width: number) => `${import.meta.env.BASE_URL}${src.replace(/^\//, "")}`;

export const srcSet = (_src: string, _widths: number[]) => undefined;
