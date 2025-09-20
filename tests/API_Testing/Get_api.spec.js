import { test, expect, request } from '@playwright/test'
import { response } from 'express'
//const data = require("/..test-data/apidata.json");
//const data =JSON.parse(JSON.stringify(require ("../test-data/apidata.json")))

test('Validate the GET response', async ({ request }) => {

   const response = await request.get("https://gorest.co.in/public/v2/users")
   console.log(response.json)
})


