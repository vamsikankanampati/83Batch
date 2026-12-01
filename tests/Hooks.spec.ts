// import {test} from '@playwright/test';

// test.beforeAll(async () => {
//     console.log("Application Opened")
// });
// test.afterAll(async () => {
//     console.log("Application Closed")
// });
// test('Hooks Test1', async () => {
//     console.log("Login Completed")
// });
// test('Hooks Test2', async () => {
//     console.log("Logout Completed")
// });
//--------
import {test} from '@playwright/test';

test.beforeEach(async () => {
    console.log("Application Opened")
});
test.afterEach(async () => {
    console.log("Application Closed")
});
test('Hooks Test1', async () => {
    console.log("Login Completed")
});
test('Hooks Test2', async () => {
    console.log("Logout Completed")
});