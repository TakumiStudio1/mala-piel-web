import { test, expect } from "@playwright/test";

/**
 * Golden path: entrar → consultar asesor → recibir recomendación → ver
 * perfume → añadir al carrito → checkout demo. Runs on both the desktop
 * (chromium) and mobile (mobile-safari) Playwright projects — see
 * playwright.config.ts — so this single spec covers the mobile flow too.
 */
test("advisor recommendation to demo checkout", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/MALA PIEL/);

  await page.goto("/encuentra-tu-huella");
  await expect(page.getByRole("heading", { name: "No necesitas saber de notas." })).toBeVisible();

  await page.getByRole("button", { name: "Intensa" }).click();
  await page
    .getByRole("button", { name: "Cuando quiera dejar huella" })
    .click();
  await page.getByRole("button", { name: "Seco y atrevido" }).click();
  await page.getByRole("button", { name: "Que llegue antes que yo" }).click();
  await page.getByRole("button", { name: "Fresco", exact: true }).click();
  await page.getByRole("button", { name: "Prefiero que recomiendes ya" }).click();

  const verPerfume = page.getByRole("link", { name: "Ver perfume" });
  await expect(verPerfume).toBeVisible({ timeout: 10_000 });
  await verPerfume.click();

  await expect(page).toHaveURL(/\/perfume\/polvora/);
  await expect(page.getByRole("heading", { name: "PÓLVORA", exact: true })).toBeVisible();

  await page.getByRole("button", { name: "Añadir al carrito" }).first().click();

  await page.goto("/carrito");
  const cartMain = page.locator("main");
  await expect(cartMain.getByText("PÓLVORA")).toBeVisible();
  await cartMain.getByRole("link", { name: "Ir al checkout" }).click();

  await expect(page).toHaveURL(/\/checkout/);
  const checkoutForm = page.locator("form");
  await checkoutForm.getByLabel("Email", { exact: true }).fill("prueba@example.com");
  await checkoutForm.getByLabel("Nombre completo").fill("Fatima Muñoz");
  await checkoutForm.getByLabel("Dirección", { exact: true }).fill("Calle Falsa 123");
  await checkoutForm.getByLabel("Ciudad").fill("Madrid");
  await checkoutForm.getByLabel("Código postal").fill("28001");

  await checkoutForm.getByRole("button", { name: "Confirmar pedido de demostración" }).click();

  await expect(page.getByText("Pedido de demostración")).toBeVisible();
  await expect(page.getByText(/Pedido MP-/)).toBeVisible();
});

test("collection filters narrow results and search finds by note", async ({ page }) => {
  await page.goto("/coleccion");
  await page.getByRole("button", { name: "Ambarado cálido" }).click();
  await expect(page.getByText("1 de 5 fragancias")).toBeVisible();

  await page.goto("/buscar?q=cuero");
  const searchMain = page.locator("main");
  await expect(searchMain.getByText(/resultados?/)).toBeVisible();
  await expect(searchMain.getByRole("link", { name: /02:17/ })).toBeVisible();
});
