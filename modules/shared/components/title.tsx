interface TitleProps {
  children: string;
}

export function Title({ children }: TitleProps) {
  if (document.title !== children) document.title = children + " - Firedeck";

  return null;
}
