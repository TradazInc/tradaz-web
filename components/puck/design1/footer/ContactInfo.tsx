import { HStack, Icon, Text, VStack } from "@chakra-ui/react";
import { PuckComponent } from "@puckeditor/core";
import { FaWhatsapp } from "react-icons/fa6";
import { LuClock, LuMail, LuMapPin, LuPhone } from "react-icons/lu";
import { FooterLink } from "./FooterLink";

export interface ContactInfoProps {
  title: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  hours: string;
}

export const ContactInfo: PuckComponent<ContactInfoProps> = ({
  title,
  phone,
  whatsapp,
  email,
  address,
  hours,
  puck,
}) => {
  const { dragRef, isEditing } = puck;

  const details = [
    {
      icon: <LuPhone />,
      text: phone,
      href: `tel:${phone.replace(/[^\d+]/g, "")}`,
    },
    {
      icon: <FaWhatsapp />,
      text: whatsapp,
      href: `https://wa.me/${whatsapp.replace(/\D/g, "")}`, // digits only
    },
    { icon: <LuMail />, text: email, href: `mailto:${email.trim()}` },
    { icon: <LuMapPin />, text: address },
    { icon: <LuClock />, text: hours },
  ].filter(({ text }) => text.trim());

  if (!isEditing && !details.length) return <></>;

  return (
    <VStack ref={dragRef} alignItems="flex-start" gapY={3} maxW="xs">
      {title && <Text fontWeight="medium">{title}</Text>}
      {details.map(({ icon, text, href }, index) => (
        <HStack key={index} alignItems="flex-start" gap={2} color="fg.muted">
          <Icon size="sm" mt={0.5} aria-hidden>
            {icon}
          </Icon>
          {href ? (
            <FooterLink
              href={href}
              isEditing={isEditing}
              wordBreak="break-word"
            >
              {text}
            </FooterLink>
          ) : (
            <Text textStyle="sm" whiteSpace="pre-line">
              {text}
            </Text>
          )}
        </HStack>
      ))}
      {!details.length && (
        <Text color="fg.muted" textStyle="sm">
          Add your contact details
        </Text>
      )}
    </VStack>
  );
};
