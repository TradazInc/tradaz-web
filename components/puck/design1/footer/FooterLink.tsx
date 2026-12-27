import { toHref } from "@/utilities/href";
import { Link, LinkProps } from "@chakra-ui/react";

interface Props extends Omit<LinkProps, "href" | "asChild"> {
  href: string;
  isEditing: boolean;
}

export const FooterLink = ({ href, isEditing, children, ...props }: Props) => {
  const url = toHref(href);

  /* No href while editing, so clicks in the Puck editor don't navigate away */
  const renderAnchor = () => {
    if (isEditing || !url) return <a>{children}</a>;
    if (!url.toLowerCase().startsWith("http")) return <a href={url}>{children}</a>; // mailto: and tel:
    return (
      <a href={url} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  };

  return (
    <Link
      asChild
      color="fg.muted"
      textStyle="sm"
      _hover={{ color: "fg" }}
      {...props}
    >
      {renderAnchor()}
    </Link>
  );
};
