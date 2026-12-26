import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/container";

export default function NotFound() {
  return (
    <Container className="page">
      <p className="eyebrow">404</p>
      <h1>Page not found<span className="period" /></h1>
      <Link className="button primary" href="/"><ArrowLeft size={18} /> Back to home</Link>
    </Container>
  );
}
