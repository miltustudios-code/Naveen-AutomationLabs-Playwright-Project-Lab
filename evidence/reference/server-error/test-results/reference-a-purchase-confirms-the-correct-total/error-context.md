# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: reference.spec.ts >> a purchase confirms the correct total
- Location: tests/reference.spec.ts:3:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByTestId('confirmation')
Expected: visible
Timeout: 4000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 4000ms
  - waiting for getByTestId('confirmation')

```

```yaml
- banner: LAB SUPPLY Practice store · no payments
- main:
  - heading "Your checkout" [level=1]
  - img
  - text: Studio desk lamp Warm sand · Quantity 1 $49.00 Order total
  - strong: $49.00
  - button "Try again"
  - status: Order could not be placed Please try again. Your basket has been kept.
  - text: Synthetic data. Nothing will be purchased.
```

# Test source

```ts
  1  | import {test,expect} from './fixtures';
  2  | /** @priority P1 @owner learner @feature checkout @story QA-142 */
  3  | test('a purchase confirms the correct total',async({page})=>{
  4  |  const scenario=process.env.NAL_SCENARIO||'slow';
  5  |  await page.goto(`/checkout.html?scenario=${encodeURIComponent(scenario)}`);
  6  |  const confirmation=page.getByTestId('confirmation');
  7  |  const total=page.getByTestId('confirmed-total');
  8  |  await page.getByRole('button',{name:'Place order',exact:true}).click();
> 9  |  await expect(confirmation).toBeVisible();
     |                             ^ Error: expect(locator).toBeVisible() failed
  10 |  await expect(total).toHaveText('$49.00');
  11 | });
  12 | 
```