package Practise;


import java.nio.file.Paths;

import org.testng.annotations.Test;

import com.microsoft.playwright.Browser;
import com.microsoft.playwright.BrowserType;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.Playwright;

public class SamplePlayWrightTest {
	
	@Test
	public void testCase1()
	{
		Playwright playwright = Playwright.create();
		Browser browser = playwright.chromium().launch(new BrowserType.LaunchOptions().setHeadless(false).setSlowMo(30));
		Page page = browser.newPage();
		page.navigate("https://www.google.com/");
		page.screenshot(new Page.ScreenshotOptions().setPath(Paths.get("google.png")));
		page.close();
		browser.close();
		playwright.close();
		
	}
}
