import{test,expect} from '@playwright/test'

test("login page",async({page})=>{
await page.goto("https://rahulshettyacademy.com/");
await page.locator("//a[normalize-space()='Sign Up']").click();
});