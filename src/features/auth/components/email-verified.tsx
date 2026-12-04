import Image from "next/image"
import { Button } from "@/components/ui/button"
import VerifiedCookie from "../assets/blocky-link-verified.svg"

export function EmailVerified() {
  return (
    <div className="flex min-h-svh items-center justify-center bg-[#FAF8F5] p-6">
      <div className="flex max-w-md flex-col items-center gap-6 text-center">
        {/* Cookie Image */}
        <div className="relative h-48 w-48">
          <Image
            src={VerifiedCookie}
            alt="Verified cookie illustration"
            fill
            className="object-contain"
          />
        </div>

        {/* Heading */}
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold text-foreground">
            Your email address has been confirmed.
          </h1>
        </div>

        {/* Description */}
        <p className="text-sm leading-relaxed text-muted-foreground">
          Your BLOCA account is ready. Log in to get started.
        </p>

        {/* Button */}
        <Button className="w-full bg-[#C4603D] hover:bg-[#C4603D]/90" size="lg">
          Back to home
        </Button>
      </div>
    </div>
  )
}
