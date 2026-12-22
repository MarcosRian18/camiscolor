import { Instagram, Mail, MessageCircle, Twitter } from "lucide-react";
import type { SocialId } from "@/data/site";

export function SocialIcon({ id, className }: { id: SocialId; className?: string }) {
  switch (id) {
    case "x":
      return <Twitter className={className} />;
    case "instagram":
      return <Instagram className={className} />;
    case "discord":
      return <MessageCircle className={className} />;
    case "email":
      return <Mail className={className} />;
  }
}
