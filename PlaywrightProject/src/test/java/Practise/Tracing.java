package Practise;

import java.nio.file.Paths;

import org.testng.annotations.AfterSuite;
import org.testng.annotations.AfterTest;
import org.testng.annotations.BeforeSuite;
import org.testng.annotations.BeforeTest;
import org.testng.annotations.Test;

import com.microsoft.playwright.Browser;
import com.microsoft.playwright.BrowserContext;
import com.microsoft.playwright.Playwright;
import com.microsoft.playwright.BrowserType.LaunchOptions;
import com.microsoft.playwright.Page;

public class Tracing {
	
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
		page.click("//input[@placeholder='Search Amazon.in']");
		page.fill("//input[@placeholder='Search Amazon.in']", "Shoes");
		page.locator("//input[@placeholder='Search Amazon.in']").press("Enter");
		try {
			Thread.sleep(3000);
		} catch (InterruptedException e) {
			e.printStackTrace();
		}
		context.tracing().stop(new com.microsoft.playwright.Tracing.StopOptions().setPath(Paths.get(System.getProperty("user.dir")+"/trace.zip")));
	}
}
