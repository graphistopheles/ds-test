# Changelog de specs

Una entrada por release, la más reciente arriba. La clasificación la calcula `npm run diff` (ADR-0001); la skill `ds-release` redacta la entrada.

## Sin publicar

## 0.1.0 · plantilla
- **Tokens:** 12 paletas primitivas (brand generada con `npm run init`), escalas numéricas y tipográficas; semánticos de color Light y Dark, numéricos, tipografía Desktop/Mobile y copy. Estados `success`, `warning`, `error` e `info`, y colores de datos (ADR-0006, ADR-0008, ADR-0016).
- **Modo de producto de ejemplo** `secundario` (ADR-0015): rampa `brand-secundario` y sobrescrituras en `specs/tokens/product/`. Se activa con `<html data-product="secundario">`. Bórralo o renómbralo en `ds.config.json → products`.
- **Contratos estables (1.x):** Avatar, Badge, Button, Card, Icon, Input, ListRow, Logo, Notice, ProgressBar, ProgressRing, ScreenHeader, SectionTitle, SegmentedControl, SegmentOption, Step, Stepper, TabBar, TabBarItem y Textarea.
- **Contratos propuestos (0.x):** Breadcrumb, Checkbox, Note, Select, SideNav, SideNavItem, Stat, Tab, Tabs, Table, TableCell y TableHeaderCell.
- **Iconos** de Lucide 1.46.0 (ADR-0017) y **Logo** con un dibujo de muestra en `specs/logo/logo.svg` (ADR-0018): reemplázalo por el de tu marca.
- **Pantallas de ejemplo** (ADR-0007): Inicio (panel con navegación inferior) y Login (en el producto `secundario`).
- Adaptadores para React, Next.js, Astro, Vue, Angular, React Native y HTML; playground; asistente de inicio (`ds-inicio`).
- ADR-0001 a ADR-0018.
