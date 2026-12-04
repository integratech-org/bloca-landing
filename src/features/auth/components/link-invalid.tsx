import Image from "next/image"
import { Button } from "@/components/ui/button"
import BrockenCookie from "../assets/blocky-link-expired.svg"

export function LinkInvalid() {
  return (
    <div className="flex min-h-svh items-center justify-center bg-[#FAF8F5] p-6">
      <div className="flex max-w-md flex-col items-center gap-6 text-center">
        {/*  Image */}
        <div className="relative h-48 w-48">
          <Image
            src={BrockenCookie}
            alt="Broken cookie illustration"
            fill
            className="object-contain"
          />
        </div>

        {/* Heading */}
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold text-foreground">
            Link no longer valid
          </h1>
        </div>

        {/* Description */}
        <p className="text-sm leading-relaxed text-muted-foreground">
          It may have expired or already been used. Please contact your admin to
          get a new one.
        </p>

        {/* Button */}
        <Button className="w-full bg-[#C4603D] hover:bg-[#C4603D]/90" size="lg">
          Request new link
        </Button>
      </div>
    </div>
  )
}
