package Practise;

import java.nio.file.Paths;
import java.util.Arrays;

import org.testng.Assert;
import org.testng.annotations.AfterTest;
import org.testng.annotations.BeforeTest;
import org.testng.annotations.Test;

import com.microsoft.playwright.Browser;
import com.microsoft.playwright.BrowserType;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.Playwright;

public class Test3 {
	Playwright playwright;
	Browser browser;
	Page page;
	
	@BeforeTest
	public void setUp()
	{
		playwright = Playwright.create();
		browser = playwright.chromium().launch(new BrowserType.LaunchOptions().setHeadless(false).setSlowMo(30).setArgs(Arrays.asList("--start-maximized")));
		page = browser.newPage();
		page.navigate("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
	}
	
	@Test
	public void testLogin()
	{
		page.locator("input[name='username']").fill("Admin");
		page.locator("input[name='password']").fill("admin123");
		page.click("button[type='submit']");
		page.waitForSelector(".oxd-topbar-header-breadcrumb");
		Assert.assertEquals(page.title(), "OrangeHRM");
		page.screenshot(new Page.ScreenshotOptions().setPath(Paths.get("Dashboard.png")));
		String heading = page.textContent(".oxd-topbar-header-breadcrumb");
		System.out.println("Dashboard Content : "+heading);
	}
	
	@AfterTest
	public void tearDown()
	{
		page.close();
		browser.close();
		playwright.close();
	}
}
