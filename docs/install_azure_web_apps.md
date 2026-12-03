# (For advanced users, beta version) Environment construction with Azure Web Apps
<span class="red bold">Note: this page is an old procedure for versions before Exment v7.0.0 (Laravel6, PHP7.4). Exment v7.0.0 (PHP8.2 or later, Laravel12) cannot be installed by these steps as they are. For the installation steps, see [manual installation](/quickstart_manual).</span>  

> **These steps have not been checked with Exment v7.** To run Exment on Azure, we recommend installing it on a virtual machine (Linux) with [Environment construction using Linux](/install_linux), or using [Docker](/install_docker).

This page describes the steps to build Exment with Azure Web Apps.  
These are the steps to create and run Azure Web Apps and MySQL.

## Important point

- Depending on your environment and versions, you may not be able to set up correctly by these steps. Please understand.

- This page only describes the steps to run Exment on Azure Web Apps.  
General IT knowledge about Azure Web Apps is not written. Please understand.  

## Procedure

### Create MySQL
- Create MySQL in the Azure portal.



### Azure Web Apps
- Create Azure Web Apps in the Azure portal.  
After that, access the Azure resource.
(image needed)


- From the left menu, select "Extensions" → "Composer" and install composer.

- From the left menu, select "Advanced Tools" and select "Go".

- In the Kudu GUI, move to the following path.
D:\home\site

- Run the following commands.

```
composer create-project laravel/laravel  --prefer-dist . "6.*" 
composer require exceedone/exment
php artisan vendor:publish --provider="Exceedone\Exment\ExmentServiceProvider"
```
