/** Title and one line under a photo. Use inside a figure. */
export default function PhotoCaption({ title, text }: { title: string; text: string }) {
  return (
    <figcaption className="border-l-2 border-primary pl-3">
      <span className="block font-display text-xl font-black uppercase leading-tight">{title}</span>
      <span className="block text-sm text-muted">{text}</span>
    </figcaption>
  );
}
