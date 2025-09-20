import { test, expect } from '@playwright/test'

// test('validate simple js alerts', async ({ page }) => {

//     await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
//     page.on('dialog', async (dailog) => {
//         console.log("Dialog Message", dailog.message())
//         console.log("Dialog type", dailog.type())
//         dailog.accept()
//     })
//     await page.getByText("Click for JS Alert").click();
// });
// test('validate confirm dialog box', async ({ page }) => {
//     //await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
//     page.on('dialog', async (dialog) => {
//         console.log("Dialog Message",dialog.message())
//         console.log("Dialog Type",dialog.type())
//         dialog.dismiss();
//     })
// await page.getByText("Click for JS Confirm").click();
// })

// test('validate the js Promt', async ({ page }) => {
//     const TestMessage = "i have accepted dialog"
//     page.on('dialog', async (dialog) => {
//         console.log(dialog.message())
//         console.log(dialog.type())
//     })

// })

test('Validate the js alert', async ({page})=>{

    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
    page.on('dialog', async (dialog) => {
        console.log("dialog message",dialog.message())
        console.log(dialog.accept())
    })

    await page.getByText("Click for JS Alert").click();
})

