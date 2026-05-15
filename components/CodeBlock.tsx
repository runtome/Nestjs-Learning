import { codeToHtml } from 'shiki';

interface CodeBlockProps {
  code: string;
  language?: string;
}

export async function CodeBlock({ code, language = 'typescript' }: CodeBlockProps) {
  const html = await codeToHtml(code, {
    lang: language,
    theme: 'github-dark',
  });

  return (
    <div
      className="rounded-lg overflow-auto text-sm my-4 [&>pre]:p-4 [&>pre]:overflow-auto"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
