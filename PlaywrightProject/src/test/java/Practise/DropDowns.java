package Practise;

import java.nio.file.Paths;

import org.testng.annotations.AfterSuite;
import org.testng.annotations.AfterTest;
import org.testng.annotations.BeforeSuite;
import org.testng.annotations.BeforeTest;
import org.testng.annotations.Test;

import com.microsoft.playwright.Browser;
import com.microsoft.playwright.BrowserContext;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.Playwright;
import com.microsoft.playwright.options.SelectOption;
import com.microsoft.playwright.BrowserType.LaunchOptions;

public class DropDowns {

	static Playwright playwright;
	static Browser browser;
	
	BrowserContext context;
	Page page;
	
	@BeforeSuite
	static void launchBrowser()
	{
		playwright = Playwright.create();
		browser = playwright.chromium().launch(new LaunchOptions().setHeadless(false));
	}
	
	@AfterSuite
	static void closeBrowser()
	{
		browser.close();
		playwright.close();
	}
	
	@BeforeTest
	void createContextandPage()
	{
		context = browser.newContext(new Browser.NewContextOptions().setViewportSize(1920,1080));
		page = context.newPage();
	}
	
	@AfterTest
	void closeContextandPage()
	{
		context.close();
		page.close();
	}
	@Test
	public void traceView()
	{
		context.tracing().start(new com.microsoft.playwright.Tracing.StartOptions().setScreenshots(true).setSnapshots(true));
		page.navigate("https://www.amazon.in/");
		//Select by value
		page.locator("#searchDropdownBox").selectOption("search-alias=fashion");
		
		try {
			Thread.sleep(3000);
		} catch (InterruptedException e) {
			e.printStackTrace();
		}
		//	Select by Visible Text
		page.locator("#searchDropdownBox").selectOption(new SelectOption().setLabel("Amazon Pharmacy"));
		
		try {
			Thread.sleep(3000);
		} catch (InterruptedException e) {
			e.printStackTrace();
		}
		//Select By Index
		page.locator("#searchDropdownBox").selectOption(new SelectOption().setIndex(10));
		try {
			Thread.sleep(3000);
		} catch (InterruptedException e) {
			e.printStackTrace();
		}
		context.tracing().stop(new com.microsoft.playwright.Tracing.StopOptions().setPath(Paths.get(System.getProperty("user.dir")+"/trace.zip")));
	}
}
