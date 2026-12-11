
// Reports in playwright :: 
/*
 Reports are of two types 
 in-built report - html, line, list, dot etc...
 third party report -- allure-reports

 :: installation of allure :

 1. npm install --save-dev allure-commandline
 2. npm install --save-dev allure-playwright
 3. Add the allure report inside the playwright config file. 
     reporter: [['html'],['allure-playwright']],

     ** Allure result folder will get added automatically when we execute any testcase for first time. 

     Execute the any code for the first time. 
     Post execution the allure-result folder will get created. 

     In order to open the allure report use the below command 
        npx allure serve allure-results

        now run the below command to capture the history
        npx allure generate allure-results --clean-o allure-report

       
        
// perform the changes and push to the github repository.


*/