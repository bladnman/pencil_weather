FINAL_01.pen

Alright, we have a file here called at final1pen. This is a Pencil file. You will need to use the Pencil MCP to be able to read it and interact. It is a full design system designed to describe an application to you and allow you to understand what this application is supposed to be.

Let me describe very briefly that this application is an application that will use an open API for weather. So you need to be able to use an open API for weather. It is a single-page web application that is bound exclusively at this point for a mobile design. So it can run in the browser, obviously, but still needs to maintain its mobile experience. So we're really focusing on mobile here.

The intention of this application is to pull the weather information and get the rain or precipitation and forecast weather for the next five hours, essentially. The main point of the application is to understand hour by hour what the likelihood or percentage chance of precipitation is for the next five hours. Other information that might be useful is what the conditions are, so not just the percentage value but also what kind of precipitation. Is it a heavy storm, a light storm? Those kinds of things would be invaluable to the application.

At this point, we will be locking the application down to San Francisco weather. In fact, let's use Portland, Oregon's weather, because it has a higher likelihood of rain. But that will eventually be something going forward that we would like to be able to configure, obviously, so don't bury it too deep. Don't bury anything too deep.

I would expect that this is probably something like a React application running on a V server, something along those lines, maybe even a Next.js server, whatever, as we might be calling a back-end API that has a key that we don't want to expose to our customers.

All design elements and understanding of those design elements can be found in the Pencil file. It is worth understanding that there are color variations and obviously bar size variations and some light animations. The animations that we will be using will be precipitation animations. My expectation would be, or assumption in fact would be, that you would want to use some kind of particle system, official particle system that you can get, third-party particle system that you can get, to help with the performance of these particles as needed.

The information of the application, if it's already running, needs to update when launched every single time, whenever it comes back to the foreground, or every hour, or on the hour, every hour, something along those lines.

I would imagine there is so much information in this Pencil file that this is going to take a fair deep design. So please come up with a very complete design before the execution of the work, and we would like you to get to conclusion of this work on your own. So you'll need some mechanism like Playwright to be able to verify visually the work that you're doing and replicate or mock data in a meaningful enough way that you can try all of the variations of weather that you might be interested in validating.