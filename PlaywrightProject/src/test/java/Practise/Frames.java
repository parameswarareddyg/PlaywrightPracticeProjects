package Practise;

import java.util.Arrays;

import org.testng.annotations.AfterTest;
import org.testng.annotations.BeforeTest;
import org.testng.annotations.Test;

import com.microsoft.playwright.Browser;
import com.microsoft.playwright.BrowserContext;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.Page.WaitForSelectorOptions;
import com.microsoft.playwright.Playwright;
import com.microsoft.playwright.options.SelectOption;
import com.microsoft.playwright.options.WaitForSelectorState;
import com.microsoft.playwright.BrowserType.LaunchOptions;
import com.microsoft.playwright.Frame;


public class Frames {

	Playwright playwright = null;
	BrowserContext browsercontext= null;
	Browser browser = null;
	Page page = null ;

	@BeforeTest
	public void setUp()
	{
		playwright = Playwright.create();
		browser = playwright.chromium().launch(new LaunchOptions().setHeadless(false).setSlowMo(300).setArgs(Arrays.asList("--window-size(1920,1080)")));
		browsercontext = browser.newContext(new Browser.NewContextOptions().setViewportSize(1920,1080));
		page = browsercontext.newPage();
		page.navigate("https://www.hyrtutorials.com/p/frames-practice.html");
	}

	@Test
	public void testFrames()
	{
		page.waitForSelector("#frm1",new WaitForSelectorOptions().setState(WaitForSelectorState.VISIBLE));
		page.frameLocator("#frm1").locator("#selectnav1").selectOption( new SelectOption().setLabel("- Java"));
		try {
			Thread.sleep(3000);
		} catch (InterruptedException e) {
			e.printStackTrace();
		}
		Frame mainframe = page.mainFrame();
		mainframe.childFrames().get(0);
		mainframe.locator("a[href='https://www.hyrtutorials.com/search/label/Tutorials']").click();
	}
	@AfterTest
	public void tearDown()
	{
		if(page!=null) {page.close();}
		if(browsercontext!=null) {browsercontext.close();}
		if(browser!=null) {browser.close();}
		if(playwright!=null) {playwright.close();}
	}

}
