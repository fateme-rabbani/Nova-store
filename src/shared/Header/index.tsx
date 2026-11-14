"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X, ShoppingCart, Sun, Moon, Languages } from "lucide-react";
import { useCatalogStore } from "@/storage/catalog";
import { useCartStore } from "@/storage/cart";
import SearchBox from "@/shared/SearchBox";
import { useLocale, useTranslations } from "next-intl";
import { createNavigation } from "next-intl/navigation";
import { routing } from "@/utils/routing";
import { useThemeContext } from "@/context/ThemeContext";
import logoLight from "@/assets/Icons/logo-light.svg";
import logoDark from "@/assets/Icons/logo-dark.svg";
import {
  Container,
  Content,
  Actions,
  IconButton,
  MenuButton,
  Logo,
  SearchContainer,
  Language,
  CartCount,
  MobileMenu,
} from "./styles";

const { Link, usePathname } = createNavigation(routing);

export default function Header() {
  const t = useTranslations("Header");
  const locale = useLocale();
  const pathname = usePathname();
  const { mode, toggleTheme } = useThemeContext();
  const search = useCatalogStore((state) => state.search);
  const setSearch = useCatalogStore((state) => state.setSearch);
  const count = useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0),
  );
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    useCartStore.persist.rehydrate();
  }, []);

  return (
    <Container>
      <Content>
        <MenuButton
          type="button"
          title={t("menu")}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </MenuButton>

        <Logo>
          <Image
            src={mode === "light" ? logoLight : logoDark}
            alt={t("logo")}
            width={112}
            height={31}
          />
        </Logo>

        <SearchContainer dir={locale === "fa" ? "rtl" : "ltr"}>
          <SearchBox
            value={search}
            onChange={setSearch}
            placeholder={t("search")}
          />
        </SearchContainer>

        <Actions>
          <IconButton type="button" onClick={toggleTheme}>
            {mode === "light" ? <Moon size={22} /> : <Sun size={22} />}
          </IconButton>

          <Language>
            <Link href={pathname} locale={locale === "fa" ? "en" : "fa"}>
              <Languages size={22} />
            </Link>
          </Language>

          <IconButton as={Link} href="/cart" title={t("cart")}>
            <ShoppingCart size={22} />
            {count > 0 && <CartCount>{count}</CartCount>}
          </IconButton>
        </Actions>
      </Content>
      {menuOpen && (
        <MobileMenu dir={locale === "fa" ? "rtl" : "ltr"}>
          <SearchBox
            value={search}
            onChange={setSearch}
            placeholder={t("search")}
          />
          <Link
            href={pathname}
            locale={locale === "fa" ? "en" : "fa"}
            title={t("language")}
          >
            <Languages size={22} />
          </Link>
        </MobileMenu>
      )}
    </Container>
  );
}
