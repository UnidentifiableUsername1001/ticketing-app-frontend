<h1 align="center">A simple issue tracking app built with React and Node</h1>

<h3 align="center">
  <a href="https://wisetickets.co.uk/demo-login">[FOR RECRUITERS] Demo Login</a> |
  <a href="https://wisetickets.co.uk/">Visit the live app</a> |
  <a href="https://github.com/UnidentifiableUsername1001/ticketing-app-backend">View API</a>
</h3>

<img src="./public/assets/AppShowcase.png" alt="WiseTickets Dashboard" width="1000">

## What is this and who is it for 🤷‍♀️

WiseTickets takes inspiration from applications like JIRA, Zendesk , Linear, Asana and the like, providing a multi-tenant issue-tracking platform with a straight-forward set of tools to structure a company's teams and the flow of related issues.

I'm a junior software engineer and this started as a resume project, progressed into a real world use case for an events company, and is now a standalone application that I'm proud to display. This project is a reflection of my progression, and there's much more to come.

## Accessing the DEMO environment

I've set-up a pre-seeded environment of the app for demonstration and testing (see link above). The environment is re-seeded every month to clean things up, so please don't get too attached to anything added during your testing. 

You can access most features via the demo environment, but editing of the demo credentials is disabled to ensure functionality, and certain API intensive operations are disabled / restricted to prevent unwanted costs & consequences on my end, namely email notifications and S3 file storage.

# Architecture

<img src="./public/assets/Architecture Diagram.png" alt="WiseTickets Dashboard" width="1000">

## Features

- Multi-tenant data isolation via careful MongoDB architecture
- Role & team based access ensuring the right users get the right information
- AWS services native - EC2 deployment and S3 storage
- Uses a variety of complex third-parties libraries and packages for advanced functionality such as: 
    - [TipTap](https://tiptap.dev/product/editor) for rich text editing
    - [TanStack Query](https://tanstack.com/query/latest) for client API calls and cache management
    - [React Router](https://reactrouter.com/) for app navigation and URL management
    - [Nodmailer's](https://nodemailer.com/) SMTP library for email notifications
- Simple local React state management, without redux, mobx, or similar
- API written in ES6 using Node.js, Express.js and mongoose (MongoDB)

## Setting up development environment 🛠

***PLEASE NOTE:*** I elected to separate the client and API into standalone repositories due to the nature of my deployment. However, if you elect to run a mono-repo, package.json, .env and git tracking should be combined and housed in the parent directory

- Create a [MongoDB](https://www.mongodb.com/cloud/atlas/register) account and set-up your cluster.
- Create a parent directory with a name of your choosing e.g. `ticketing-app`
- Run `git clone https://github.com/UnidentifiableUsername1001/ticketing-app-frontend.git`
- Run `git clone https://github.com/UnidentifiableUsername1001/ticketing-app-backend.git`
- Create an empty `.env` file in both the client and API directory, copy `/.env.example` contents into each respectively (or combine if running a mono-repo).
- Run `npm ci` in each directory (or root directory if mono-repo)
- `cd ticketing-app-backend; node app.js`
- `cd ticketing-app-frontend; npm run dev`
- App should be running on `http://localhost:3000/`

## Missing features and limitations

There are features missing from this application which I intend on implementing in the future. I'll list major features individually and minor features as a condensed list:

### Scaling and Architecture

As described in the architectural diagram, the application is deployed on a single EC2 instance, with static content served and client API requests being fowarded via NGINX, with third party processes handled during the API request lifecycle (S3 presigning and Resend emails) rather than using a job based pattern. This is acceptable at the applications current scale, but quickly becomes insufficient in the event of increased load.

### Unit/Integration tests 🧪

Currently no testing but it is on the way

### Accessibility & Responsiveness♿

Planned for the next iteration.

Not all components have properly defined [aria attributes](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA), visual focus indicators etc.  

### Error handling, error boundaries and event logging

I'm currently employing basic console logging to identify errors and address reactively during development. In the near future I intend to overhaul error handling app-wide by: 
- Employing error boundaries and comprehensive messaging on the client side
- Uniform and predictable error formatting and exchange between client and API

Furthermore, implementation of a rigorous event logging service on the serverside is desired. 

## Contributing

I will not be accepting PR's on this repository. Feel free to fork and maintain your own version.

## License

[MIT](https://opensource.org/licenses/MIT)

<hr>

<h3 align="center">
  <a href="https://wisetickets.co.uk/demo-login">[FOR RECRUITERS] Demo login</a> |
  <a href="https://wisetickets.co.uk/">Visit the live app</a> |
  <a href="https://github.com/UnidentifiableUsername1001/ticketing-app-backend">View API</a>
</h3>
