# Natural Intelligence Frontend

This is the frontend of Natural Intelligence.


## Getting Started

### Running the app

1. [Fork](https://docs.github.com/en/get-started/quickstart/fork-a-repo#forking-a-repository) this repo.
2. [Clone](https://docs.github.com/en/get-started/quickstart/fork-a-repo#cloning-your-forked-repository) **your** forked repo.
3. Open your terminal and navigate to the directory containing your cloned project.
4. Install dependencies for the project by entering this command:

```bash
yarn install
```

5. Run the app in development mode by entering this command:

```bash
yarn start
```

6. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.
7. You should see a page like this.
   ![Basic Page](public/images/BasicPage.png)

### Navigating the code

This is the main file structure

```
.
├── node_modules
├── public
├── src
├── README.md
├── tsconfig.json
├── package.json
├── .eslintrc.js
├── .prettierrc.js
└── yarn.lock
```

## Additional Notes

-   This project uses [Typescript](https://www.typescriptlang.org/).
-   The linting and code formatting rules are specified in `.eslintrc.js` and `.prettierrc.js` respectively.
-   The available scripts are in `package.json`.

## Acknowledgements

This project was bootstrapped with [CVWO Assignment Sample React App](https://github.com/CVWO/sample-react-app).
This project uses [MUI](https://mui.com/),
[ESLint](https://eslint.org/), [Prettier](https://prettier.io/).

This project was built using the following tutorials:
- https://blog.theashishmaurya.me/handling-jwt-access-and-refresh-token-using-axios-in-react-app
- https://medium.com/@m.moshek/streaming-llm-output-with-django-react-and-langchain-tutorial-2963275b4f9c
- https://www.taniarascia.com/websockets-in-redux/
- https://fatmali.medium.com/use-context-and-custom-hooks-to-share-user-state-across-your-react-app-ad7476baaf32