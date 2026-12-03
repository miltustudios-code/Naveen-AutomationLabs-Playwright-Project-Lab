# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: reference.spec.ts >> a purchase confirms the correct total
- Location: tests/reference.spec.ts:3:1

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  getByTestId('confirmed-total')
Expected: "$49.00"
Received: "$39.00"
Timeout:  4000ms

Call log:
  - Expect "toHaveText" with timeout 4000ms
  - waiting for getByTestId('confirmed-total')
    12 × locator resolved to <strong data-testid="confirmed-total">$39.00</strong>
       - unexpected value "$39.00"

```

```yaml
- strong: $39.00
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
  9  |  await expect(confirmation).toBeVisible();
> 10 |  await expect(total).toHaveText('$49.00');
     |                      ^ Error: expect(locator).toHaveText(expected) failed
  11 | });
  12 | 
```