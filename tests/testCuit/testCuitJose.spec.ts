import { test, expect } from '@playwright/test';

import dnis from '../data/dniToTest.json';
//import fs from "fs"
//coment 
test('cuitonline', async ({ page }) => {

    for (let dni of dnis){

        let url = `https://www.cuitonline.com/search/${dni.dni}`;
        await page.goto(url);

        let currentNomApe = await page.locator("h2[class='denominacion']").textContent();
        let currentSex = await page.locator("//i").textContent();
      
        expect(currentNomApe).toEqual(dni.nomApe.toUpperCase());
        expect(currentSex).toContain(dni.sexo);
    }

 //   fs.writeFileSync("dnisBuscados.json", JSON.stringify({dni:"11111"}));

});