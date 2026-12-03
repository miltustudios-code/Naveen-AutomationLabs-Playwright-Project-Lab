# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: checkout.spec.ts >> a purchase confirms the correct total
- Location: tests/checkout.spec.ts:5:1

# Error details

```
Error: The confirmed total should be $49.00

expect(received).toBe(expected) // Object.is equality

Expected: "$49.00"
Received: "$39.00"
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
    - status [ref=e18]:
      - generic [ref=e19]: Order confirmed
      - generic [ref=e20]:
        - text: Order LAB-137AEC59 · Total
        - strong [ref=e21]: $39.00
    - generic [ref=e22]: Synthetic data. Nothing will be purchased.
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
  12 |  expect(await confirmation.isVisible(),'The confirmation should be visible').toBe(true);
> 13 |  expect(await total.textContent(),'The confirmed total should be $49.00').toBe('$49.00');
     |                                                                           ^ Error: The confirmed total should be $49.00
  14 | });
  15 | 
```