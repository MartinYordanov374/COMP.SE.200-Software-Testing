# COMP.SE.200 Software Testing CI Project
[![Coverage Status](https://coveralls.io/repos/github/MartinYordanov374/COMP.SE.200-Software-Testing/badge.png)](https://coveralls.io/github/MartinYordanov374/COMP.SE.200-Software-Testing?branch=main)
# Tech Stack 
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)
![Mocha](https://img.shields.io/badge/-mocha-%238D6748.svg?style=for-the-badge&logo=mocha&logoColor=white)
![Chai](https://img.shields.io/badge/Chai-A30701.svg?style=for-the-badge)
![GitHub Actions](https://img.shields.io/badge/github%20actions-%232671E5.svg?style=for-the-badge&logo=githubactions&logoColor=white)

## Table of Contents
1. [Project Introduction](#Project-introduction)
2. [What we strived to achieve and learn through this project?](#What-we-strived-to-achieve-and-learn-through-this-project)
3. [Project Structure](#Project-Structure)
4. [Testing Approaches](#Testing-approaches)
5. [AI Usage](#AI-Usage)
6. [Improvement Areas](#Improvement-Areas)
7. [Getting Started](#Getting-Started)
8. [Repository Purpose](#Purpose-of-this-repository)

## Project Introduction
This is the CI project for group 38 of COMP.SE.200 (Software Testing) course at Tampere University, 2026. 

For this project, we had to write unit tests for selected files a utility library that course staff presented to us. We do this with the assumption that those files be used in an e-commerce application. 

Besides that, we have to write a test report in which we document any bugs that we find, in addition to the initial testing plan that we came up with during the first part of the project work. 

## What we strived to achieve and learn through this project?
Through this project, we strove to learn how to write unit tests using Mocha and Chai for a JavaScript codebase, since the entire utility library is written in JavaScript. Moreover, we got to practice different kinds of testing and testing approaches besides unit testing, i.e., integration testing where applicable, happy path testing, sad path testing, etc.

During the project work, we strived to achieve a code coverage between 70% and 80%, as we already estimated this to be a realistic target during the initial phase of our testing plan. Our tests achieved a code coverage of 89% (88.792%, to be specific).

## Project Structure
The project is structured as shown on the tree below. We wrote our code entirely in the test directory. You will notice that without the AI tests in the **test** directory, we have 9 files. One of them performs integration tests **and** unit tests, thus we actually cover the minimal requirement of testing 10 files.

Note that the utility library has not been modified and is *as-is* in the **src** directory
```
.
├── LICENSE
├── README.md
├── package-lock.json
├── package.json
├── src
│   ├── LICENSE
│   ├── add.js
│   ├── at.js
│   ├── camelCase.js
│   ├── capitalize.js
│   ├── castArray.js
│   ├── ceil.js
│   ├── chunk.js
│   ├── clamp.js
│   ├── compact.js
│   ├── countBy.js
│   ├── defaultTo.js
│   ├── defaultToAny.js
│   ├── difference.js
│   ├── divide.js
│   ├── drop.js
│   ├── endsWith.js
│   ├── eq.js
│   ├── every.js
│   ├── filter.js
│   ├── get.js
│   ├── isArguments.js
│   ├── isArrayLike.js
│   ├── isArrayLikeObject.js
│   ├── isBoolean.js
│   ├── isBuffer.js
│   ├── isDate.js
│   ├── isEmpty.js
│   ├── isLength.js
│   ├── isObject.js
│   ├── isObjectLike.js
│   ├── isSymbol.js
│   ├── isTypedArray.js
│   ├── keys.js
│   ├── map.js
│   ├── memoize.js
│   ├── reduce.js
│   ├── slice.js
│   ├── toFinite.js
│   ├── toInteger.js
│   ├── toNumber.js
│   ├── toString.js
│   ├── upperFirst.js
│   └── words.js
└── test
    ├── add.AITests.test.js
    ├── add.TestSuite.test.js
    ├── castArray.test.js
    ├── countBy.test.js
    ├── endsWith.test.js
    ├── filter.test.js
    ├── generatedToNumber.test.js
    ├── isEmpty.test.js
    ├── isObject.test.js
    ├── slice.test.js
    └── toNumber.test.js
```
## Testing Approaches
Since the utility library was provided to us in its entirety, the testing method we followed was classical <a href='https://en.wikipedia.org/wiki/White-box_testing'>white-box testing</a> combined with <a href='https://en.wikipedia.org/wiki/Exploratory_testing'>exploratory testing.</a> This allowed us to streamline writing the unit tests and checking their results.
We also worked in different branches to avoid causing confusion in the codebase or unit testing code.

In order to divide the work equally and track tasks effectively, we used GitHub Issues. Later on in the project, we utilized GitHub Issues to also track, report and document bugs. 

Initially we only marked 8 of the files from the utility library as "M", which stands for "Must Test", according to the <a href='https://en.wikipedia.org/wiki/MoSCoW_method'>MoSCoW method.</a>

The files that our tests concerned ended up being:
1. add.js
2. castArray.js
3. countBy.js
4. endsWith.js
5. filter.js
6. isEmpty.js
7. drop.js (as a part of an integration test with filter.js)
8. isObject.js
9. slice.js
10. toNumber.js
    
### Integration Testing and Prioritization
Since the course requires students to test at least 10 of the library functions according to our prioritisation, **we had to change our testing plan slightly.** 

We went over the prioritisation list and selected the "IsEmpty" file, marked as "C" (Could test), to be tested. Since we wanted to practice integration testing, we also looked for a file from the list we could pair it with. Unfortunately, when doing the initial planning, we did not think of integration testing, and we did not include the file "drop" from the utility library in the prioritisation table. However, **we combined the "isEmpty" and "drop" files to perform integration testing between both files.** 

Our idea was that, via both files, we could simulate a user removing items from their shopping cart and check if we can detect any bugs that may occur in this testing scenario, such as items not getting removed or the cart not getting registered as empty if it no longer includes any products.

### Code coverage reports
Besides writing the tests, the course required us to create a <a href='https://en.wikipedia.org/wiki/Code_coverage'>code coverage</a> report. We chose to use <a href='https://www.npmjs.com/package/c8'>c8</a> and <a href='https://www.npmjs.com/package/mocha-lcov-reporter'>mocha-lcmv-reporter</a>.

By pressing the coverage badge at the top of this README file, you can access our full history of code coverage reports and see how our code coverage percentage changed throughout the project.

### GitHub Actions CI Pipeline
The course said that we must have a CI pipeline that automates the entire process of installing all dependencies, running the tests and generating the code coverage report. 

You can find our pipeline code in the **.github/workflows** directory with the file name **node.js.yml**.

The way it works is as follows:

1. The pipeline is triggered upon a push to a branch or upon opening a pull request.
2. The pipeline builds a VM (Virtual Machine), in which it will execute all of the code it runs.
3. The pipeline installs Node, which is needed for executing the tests and generating test reports later.
4. The pipeline installs all of the dependencies via npm (Node Package Manager) and runs the testing and test report command.
5. The pipeline sends the locally generated test coverage data to Coveralls via the Coveralls API, and the code coverage badge gets updated.

Initially, we ran into an issue where the CI pipeline would fail when a test failed, and we had to include the *continue-on-error: true* line. It ensures that the coverage report is still generated, even though some tests might have failed. 


## AI Usage
The course requirements encouraged us to explore how AI could be utilized in writing test cases. We utilized GPT 5.6 as well as <a href='https://proton.me/lumo'>Lumo, the AI assistant by Proton.</a> It offers zero-trust encryption, and it is "built and based in Europe". GPT 5.6 was utilized for **toNumber.js**, and Lumo was utilized for the **add.js** tests.

The purpose of using both AIs was to have them generate test cases for two of our files and use them to compare with our test cases.
The files we let the AI write test cases for are **add.js** and **toNumber.js**.

You can find the AI-generated files in the **test** directory as **add.AITests.test.js** and **generatedToNumber.test.js**.

In the case of Lumo, what struck us the most is that it completely failed to consider the context in which the add function is supposed to be used (summing the prices of products in the shopping cart). Instead, it treated the add.js function as a generic mathematics function. Maybe this is due to the prompt we gave it. For more context, check the human-authored comment at the end of the **add.AITests.test.js** file.

On the other hand, Lumo tried breaking the function by testing various edge cases, such as sending Symbol data type as a parameter to the function. We did not consider some of those cases when writing our tests.

GPT 5.6 seems to have gone the same path but with more organised and in-depth edge-case test cases. 

## Improvement Areas
The project could be improved by writing more integration tests. This would also raise the likelihood of achieving higher code coverage. In addition, the integration tests could test more than two files at once. That way, we could achieve complete workflows, such as a user adding items to their cart, checking if the total cart value is calculated correctly, and then removing products from the cart.

## Getting Started
You could either *fork* or *clone* this repository and change everything to fit your requirements.
The other option is to just take the workflow file and modify it for your purposes in your repository.

Keep in mind that in any case, you would need to have your own *coveralls GitHub token* as a repository secret. Otherwise, your coverage report part is not going to work.

If you are running the tests locally and you do not need the CI pipeline, then execute the following commands:

```
npm install
npm run test-cov
```

The two commands will first install all of the project dependencies, then run the tests, and generate a coverage report locally.

## Purpose of this repository

This is a project template for students participating in Software Testing course
at Tampere University.

The repository only contains the source code that is under testing, `package.json` skeleton
and LICENSE file.

Source code folder contains a separate license file that must **NOT** be removed under any circumstances!
Removing this license file directly violates terms and conditions of the software under testing.
Individuals who remove or modify the license file will also carry the consequences.
