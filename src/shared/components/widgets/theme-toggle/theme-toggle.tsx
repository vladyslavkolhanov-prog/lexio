"use client"

import { useSyncExternalStore } from "react"

import { useTranslations } from "next-intl"
import { useTheme } from "next-themes"

import { Button, ButtonSkeleton } from "@/shared/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu"
import { MoonIcon, SunIcon, SunMoonIcon } from "@/shared/icons"
import { cn } from "@/shared/utils/cn"

type Props = {
  className?: string
}

export const ThemeToggle = ({ className }: Props) => {
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )
  const { theme, setTheme } = useTheme()

  const t = useTranslations("themeToggle")

  if (!mounted) {
    return (
      <ButtonSkeleton
        size="icon-xs"
        className={cn(
          "focus-visible:ring-0 focus-visible:ring-offset-0",
          className
        )}
      />
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            className={cn(
              "focus-visible:ring-0 focus-visible:ring-offset-0",
              className
            )}
          >
            {theme === "system" ? (
              <SunMoonIcon />
            ) : theme === "dark" ? (
              <MoonIcon />
            ) : (
              <SunIcon />
            )}
            <span className="sr-only">{t("srLabel")}</span>
          </Button>
        }
      />

      <DropdownMenuContent align="end">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="text-center">
            {t("appearance")}
          </DropdownMenuLabel>

          <DropdownMenuSeparator />

          <DropdownMenuRadioGroup
            value={theme}
            onValueChange={setTheme}
          >
            <DropdownMenuRadioItem value="system">
              {t("system")}
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="dark">
              {t("dark")}
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="light">
              {t("light")}
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
