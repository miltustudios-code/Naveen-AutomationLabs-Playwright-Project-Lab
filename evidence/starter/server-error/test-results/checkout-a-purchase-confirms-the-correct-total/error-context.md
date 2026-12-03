# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: checkout.spec.ts >> a purchase confirms the correct total
- Location: tests/checkout.spec.ts:5:1

# Error details

```
Error: The confirmation should be visible

expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e3]: LAB SUPPLY
    - generic [ref=e4]: Practice store · no payments
  - main [ref=e5]:
    - heading "Your checkout" [level=1] [ref=e6]
    - generic [ref=e7]:
      - generic [ref=e12]:
        - generic [ref=e13]: Studio desk lamp
        - text: Warm sand · Quantity 1
      - generic [ref=e14]: $49.00
    - generic [ref=e15]:
      - generic [ref=e16]: Order total
      - strong [ref=e17]: $49.00
    - button "Try again" [ref=e18] [cursor=pointer]
    - status [ref=e19]:
      - generic [ref=e20]: Order could not be placed
      - text: Please try again. Your basket has been kept.
    - generic [ref=e21]: Synthetic data. Nothing will be purchased.
```

# Test source

```ts
  1  | import {test,expect} from './fixtures';
  2  | // Requirements: a confirmed order and a $49.00 total.
  3  | // Repair the synchronisation; preserve meaningful assertions.
  4  | /** @priority P1 @owner learner @feature checkout @story QA-142 */
  5  | test('a purchase confirms the correct total',async({page})=>{
  6  |  const scenario=process.env.NAL_SCENARIO||'slow';
  7  |  await page.goto(`/checkout.html?scenario=${encodeURIComponent(scenario)}`);
  8  |  const confirmation=page.getByTestId('confirmation');
  9  |  const total=page.getByTestId('confirmed-total');
  10 |  await page.getByRole('button',{name:'Place order',exact:true}).click();
  11 |  await page.waitForTimeout(1000);
> 12 |  expect(await confirmation.isVisible(),'The confirmation should be visible').toBe(true);
     |                                                                              ^ Error: The confirmation should be visible
  13 |  expect(await total.textContent(),'The confirmed total should be $49.00').toBe('$49.00');
  14 | });
  15 | 
```