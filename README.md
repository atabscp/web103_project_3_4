# WEB103 Project 3 - *Full Stack App*

Submitted by: **Dosbol Aliev**

About this web app: **Create Website which has Back-end and front-end**

Time spent: **5** hours

## Required Features

The following **required** functionality is completed:

<!-- Make sure to check off completed functionality below -->

- [X] **The web app uses React to display data from the API**
- [X] **The web app is connected to a PostgreSQL database, with an appropriately structured Events table**
  - [X]  **NOTE: Your walkthrough added to the README must include a view of your Render dashboard demonstrating that your Postgres database is available**
    
<img width="1965" height="1051" alt="Screenshot from 2025-10-10 14-38-46" src="https://github.com/user-attachments/assets/a87d6281-669a-4cee-826b-9548dec11144" />

  - [X]  **NOTE: Your walkthrough added to the README must include a demonstration of your table contents. Use the psql command 'SELECT * FROM tablename;' to display your table contents.**
     
  - [ ]  <img width="805" height="440" alt="Screenshot from 2025-10-10 14-37-45" src="https://github.com/user-attachments/assets/01d67abf-d02e-466d-bd9e-0130e214bca8" />

- [X] **The web app displays a title.**
- [X] **Website includes a visual interface that allows users to select a location they would like to view.**
  - [X] *Note: A non-visual list of links to different locations is insufficient.* 
- [X] **Each location has a detail page with its own unique URL.**
- [X] **Clicking on a location navigates to its corresponding detail page and displays list of all events from the `events` table associated with that location.**

The following **optional** features are implemented:

- [X] An additional page shows all possible events
  - [X] Users can sort *or* filter events by location.
- [X] Events display a countdown showing the time remaining before that event
  - [X] Events appear with different formatting when the event has passed (ex. negative time, indication the event has passed, crossed out, etc.).

The following **additional** features are implemented:

- [X] List anything else that you added to improve the site's functionality!

## Video Walkthrough

Here's a walkthrough of implemented required features:

https://www.loom.com/share/73df614381864481aa871cd7487b9f7a?sid=60d33ba6-84ff-4c2c-b45e-8a937440a0f2

## Notes

- During development, some challenges were encountered, including:
- Connecting the React front-end to the PostgreSQL database through the API and ensuring correct data fetching.
- Structuring the database so that events could be efficiently filtered by location.
- Implementing a countdown timer for events while handling past events formatting.
- Ensuring that each location had a unique URL and correctly routed to its detail page.
- Overall, this project provided a practical experience in integrating front-end React components with a back-end database and creating dynamic pages based on database content.

## License

Copyright [2025] [Dosbol Aliev]

Licensed under the Apache License, Version 2.0 (the "License"); you may not use this file except in compliance with the License. You may obtain a copy of the License at

> http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.
