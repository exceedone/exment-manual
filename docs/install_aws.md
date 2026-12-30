# (For advanced users, beta version) Environment construction with AWS - Redundant configuration
These are the steps to put Exment on Amazon Linux 2023 of AWS.  
They start from installing the web server and build everything from nothing.  
These steps are for **a configuration with redundant web servers (several web servers)**.  
Note: for a simple configuration with one server, see [Environment construction with AWS - single configuration](/install_aws_single).

The overall flow is as follows.

1. Create the network (VPC, subnets, internet gateway, route table, security groups)
2. Create the storage places (AWS S3, MySQL, Redis)
3. Create the EC2 instances and put Exment on web server A
4. Create web server B from the AMI of web server A
5. Create the load balancer (Amazon Elastic Load Balancing)
6. On both web servers A and B, make the settings for using the load balancer

<figure class="dg" data-dg="aws_shape" role="group" aria-label="The finished redundant setup on AWS">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>Browser</b><small>PC or phone of each user</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-gray h"><i class="dg-i i-share"></i><div class="dg-t"><b>Load balancer</b><small>Shares the access between two servers</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-blue main"><i class="dg-i i-server"></i><div class="dg-t"><b>Web server A</b><small>Exment</small></div></div>
<div class="dg-node c-blue main"><i class="dg-i i-server"></i><div class="dg-t"><b>Web server B</b><small>Made as a copy of A, with the same Exment</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-green"><i class="dg-i i-data"></i><div class="dg-t"><b>Database</b><small>Amazon RDS</small></div></div>
<div class="dg-node c-green"><i class="dg-i i-file"></i><div class="dg-t"><b>Files</b><small>Amazon S3</small></div></div>
<div class="dg-node c-green"><i class="dg-i i-clock"></i><div class="dg-t"><b>Login state</b><small>Amazon ElastiCache (Redis)</small></div></div>
</div>
<div class="dg-foot box">For maintenance, you enter the web servers through a bastion server.</div>
<figcaption>Both web servers use the same database, files and login state, so that people can keep using one if the other stops</figcaption>
</figure>

<figure class="dg" data-dg="aws_order" role="group" aria-label="Order of building the redundant setup on AWS, and where to edit .env">
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">1</i><i class="dg-i i-share"></i><div class="dg-t"><b>Create the network</b><small>VPC, subnets, route tables, security groups</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green h"><i class="dg-n corner">2</i><i class="dg-i i-data"></i><div class="dg-t"><b>Create the storage</b><small>Files: Amazon S3</small><small>Database: Amazon RDS</small><small>Login state: ElastiCache (Redis)</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-amber h main"><i class="dg-n corner">3</i><i class="dg-i i-server"></i><div class="dg-t"><b>Create web server A</b><small>Write the S3 and Redis values in .env</small><small>Install Exment in the browser</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">4</i><i class="dg-i i-box"></i><div class="dg-t"><b>Copy A to create B</b><small>Created from the AMI (image) of A</small><small>.env is also the same as on A</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-gray h"><i class="dg-n corner">5</i><i class="dg-i i-share"></i><div class="dg-t"><b>Create the load balancer</b><small>Register both A and B</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber h main"><i class="dg-n corner">6</i><i class="dg-i i-gear"></i><div class="dg-t"><b>Add the load balancer values to .env</b><small>Use the same values on A and B</small></div></div>
</div>
<figcaption>You edit .env in steps 3 and 6: step 3 on A only, step 6 on both A and B</figcaption>
</figure>

## Environment
The steps on this page were made with the following configuration.
- VPC
- Subnets
    - Public A
    - Public B
- Route table
- Internet gateway
- Security groups
- Amazon S3
- Amazon RDS
    - MySQL 8.4.x
- Amazon ElastiCache
    - Redis OSS 7.1
- Amazon Linux 2023-A
    - The latest Amazon Linux 2023 AMI
    - Apache 2.4.x
    - PHP 8.3.x (php-fpm)
- Amazon Linux 2023-B
    - The latest Amazon Linux 2023 AMI
    - Apache 2.4.x
    - PHP 8.3.x (php-fpm)
- Amazon Linux 2023-springboard
    - The latest Amazon Linux 2023 AMI
- Amazon Elastic Load Balancing
    - Application Load Balancer


## Important point

- Depending on your environment and versions, you may not be able to set up as written in these steps. Please understand.

- This page only describes the steps to run Exment on Linux.  
General IT knowledge such as AWS, SSH, creating a database and Linux commands is not written. Please understand.

- **These steps assume that you run them with an administrator account. If a user who is not an administrator runs them, add "sudo" to the beginning of the commands**.

- If an error occurs during installation, see [Troubleshooting](/troubleshooting).

- These steps are based on the [AWS tutorial](https://docs.aws.amazon.com/linux/al2023/ug/ec2-lamp-amazon-linux-2023.html).

## Procedure

### VPC
Create a VPC with the following settings.

- Name : any (example : exment-vpc)
- IPv4 CIDR block : XXX.XXX.0.0/16 (example : 172.31.0.0/16)
- IPv6 CIDR block : none
- Tenancy : default
- If DNS resolution and DNS hostnames are disabled, change each to "Enabled"

### Subnet
Create the subnets with the following settings.

#### Public subnet A
- Name : any (example : exment-subnet-public1)
- VPC : the VPC created above
- Availability Zone : ap-northeast-1a
- IPv4 CIDR block : XXX.XXX.1.0/24 (example : 172.31.1.0/24)

#### Public subnet B
- Name : any (example : exment-subnet-public2)
- VPC : the VPC created above
- Availability Zone : ap-northeast-1c
- IPv4 CIDR block : XXX.XXX.2.0/24 (example : 172.31.2.0/24)


### Internet Gateway
- Name : any (example : exment-igw)
- After creating it, attach it to the VPC created earlier

### Loot table
- A route table has been created automatically in the VPC you made earlier.  
You can edit its Name. (example : exment-rt)

- Select that route table and, in "Routes" of the tabs at the bottom of the page, add the following.
    - Destination : 0.0.0.0/0
    - Target : Internet Gateway (the internet gateway created above)

- In "Subnet associations" of the tabs at the bottom of the page, add public subnet A and public subnet B.


### Security Group
Create the security groups with the following settings.

#### Security Group - SSH
- Name : any (example : exment-sg-ssh)
- Description : any (example : exment-sg-ssh)
- VPC : the VPC created above

After creating it, add an inbound rule
- Type : SSH
- Port : 22
- Source : the IP address that connects by SSH
- VPC : the VPC created above

#### Security Group - SSH Private
- Name : any (example : exment-sg-ssh-private)
- Description : any (example : exment-sg-ssh-private)
- VPC : the VPC created above

After creating it, add an inbound rule
- Type : SSH
- Port : 22
- Source :  (the group ID of "Security Group - SSH")
- VPC : the VPC created above

#### Security Group-Web
- Name : any (example : exment-sg-web)
- Description : any (example : exment-sg-web)

After creating it, add an inbound rule
- Type : HTTP
- Port : 80
- Source : 0.0.0.0/0, ::/0

When the listener of the load balancer is HTTPS, add this rule too.
- Type : HTTPS
- Port : 443
- Source : 0.0.0.0/0, ::/0

#### Security Group - MySQL
- Name : any (example : exment-sg-mysql)
- Description : any (example : exment-sg-mysql)

After creating it, add an inbound rule
- Type : MYSQL/Aurora
- Port : 3306
- Source : (the group ID of "Security Group-Web")

#### Security Group - Redis
- Name : any (example : exment-sg-redis)
- Description : any (example : exment-sg-redis)

After creating it, add an inbound rule
- Type : Custom TCP Rule
- Port : 6379
- Source : (the group ID of "Security Group-Web")


### AWS S3
- Create the AWS S3 buckets and the IAM.  
Note: reference: [Super easy! Steps to use S3 with Laravel](https://qiita.com/tiwu_official/items/ecb115a92ebfebf6a92f) (Japanese)  
Do "Create the IAM for S3" and "Create the bucket" of the URL above.  
Note: create four kinds of buckets: "for attachments", "for backup files", "for plugins" and "for templates".


### MySQL
> This section describes the settings for creating MySQL with Amazon RDS. You can also build it by creating a separate instance, installing MySQL on it and connecting from each web server.  
For how to install MySQL on a server, see the [MySQL installation procedure](/install_mysql).

- Engine : MySQL
- Version : 8.4.x
- Instance identifier : any (example : exment-db)
- DB instance class : any (example : db.t4g.micro)
- User name, password : set your own
- Virtual Private Cloud : the VPC created earlier
- Additional connectivity configuration
    - VPC security group : Security Group - MySQL
    - Availability Zone : no preference


### Redis
> This section describes the settings for creating Redis with ElastiCache. You can also build it by creating a separate instance, installing Redis on it and connecting from each web server.  
Note: how to install Redis on a server has moved to the [Driver change of session cache](/additional_session_cache_driver) page.

- Cluster engine : Redis OSS
- Name : any (example : exment-redis)
- Engine version compatibility : 7.1
- Port : 6379
- Node type : any (example : cache.t4g.micro)
- Subnet group : create new
    - Name : any (example : exment-redis-subnet)
    - VPC : the VPC created earlier
    - Subnets : enter all the information
- Security group : Security Group - Redis


### EC2
Create two kinds of EC2 instances. (A springboard server and one web server. The second web server is copied later)  
The springboard server is the server you connect to first when you connect to a web server by SSH.

#### Springboard server
- AMI : Amazon Linux 2023 AMI (64-bit (x86), the latest one)
- Instance size : any (example : t3.nano)
- Number of instances : 1
- Network : the VPC created earlier
- Subnet : any
- Auto-assign public IP : Enable
- Tag : key - Name, value - any (example : exment-step)
- Security group : Security Group - SSH

#### Web server
- AMI : Amazon Linux 2023 AMI (64-bit (x86), the latest one)
- Instance size : any (example : t3.micro)
- Number of instances : 1
- Network : the VPC created earlier
- Subnet : public subnet A
- Auto-assign public IP : Enable
- Tag : key - Name, value - any (example : exment-web1)
- Security group : Security Group - SSH Private, Security Group-Web


### Web server-A

#### Connect to web server-A
- Connect to the **springboard server** by SSH.

- Send the key needed to connect to the EC2 instance (here, "exment_key.pem") to the springboard server.

- Run the following command to change the permissions of the SSH key.

~~~
chmod 700 exment_key.pem
~~~

- Run the following command to connect to web server A by SSH.

~~~
ssh -i ~/exment_key.pem ec2-user@(private IP address of web server A)
~~~

#### Web server settings

- Run the following commands to bring the packages up to date and install the required software.

~~~
sudo dnf -y update
sudo dnf -y install httpd wget unzip mariadb1011-client-utils
sudo dnf -y install php8.3 php8.3-fpm php8.3-mysqlnd php8.3-pdo php8.3-gd php8.3-mbstring php8.3-xml php8.3-intl php8.3-zip php8.3-bcmath php8.3-opcache php8.3-sodium
~~~

Note: PHP 8.3 is installed to match the requirements of Exment 7.3 ([Server](/server?id=operating-environment)). `mariadb1011-client-utils` gives the `mysql` and `mysqldump` commands (Exment uses them for backups).

- Run the following commands to start php-fpm and Apache and set them to start automatically.  
On Amazon Linux 2023, Apache runs PHP through php-fpm.

~~~
sudo systemctl start php-fpm httpd
sudo systemctl enable php-fpm httpd
~~~

- Create swap space (disk space used when memory is not enough).

~~~
sudo dd if=/dev/zero of=/swapfile bs=1M count=1024
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
~~~

- Make the swap space be used after the server is restarted, too.

~~~
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
~~~

- Change the PHP setting values to the values recommended for Exment ("Recommended settings" of [Server](/server?id=recommended-settings)). The values of OPcache (it makes PHP faster) are set as recommended on the [Tuning](/tuning) page, too. Make a settings file with the following commands and restart php-fpm.

~~~
sudo tee /etc/php.d/99-exment.ini <<'EOF'
memory_limit = 512M
max_input_vars = 10000
upload_max_filesize = 10M
post_max_size = 10M
max_file_uploads = 100
max_execution_time = 180
opcache.memory_consumption = 256
opcache.interned_strings_buffer = 16
opcache.max_accelerated_files = 20000
EOF
sudo systemctl restart php-fpm
~~~

- Install composer.
~~~
cd ~
php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
php composer-setup.php
php -r "unlink('composer-setup.php');"
sudo mv composer.phar /usr/local/bin/composer
~~~

- Let PHP (php-fpm) find composer. Open the settings file, remove the `;` at the start of the line `;env[PATH] = /usr/local/bin:/usr/bin:/bin`, save, and restart php-fpm.

~~~
sudo vi /etc/php-fpm.d/www.conf
~~~

~~~
sudo systemctl restart php-fpm
~~~

- Edit httpd.conf.

~~~
sudo vi /etc/httpd/conf/httpd.conf

# Add the following to the end

<VirtualHost *:80>
  DocumentRoot /var/www/exment/public
  <Directory /var/www/exment/public>
    AllowOverride All
    Require all granted
  </Directory>
</VirtualHost>
~~~

- Restart apache.
~~~
sudo systemctl restart httpd
~~~

- Set the file permissions. Run the following command.

~~~
# Add the ec2-user user to the apache group
sudo usermod -a -G apache ec2-user
~~~

- Place Exment on the server. Download the latest Exment file and extract it.  
Note: these are the steps of the easy installation. For a manual installation, place it by following the [manual installation](/quickstart_manual) page.

~~~
cd /var/www
sudo wget https://exment.net/downloads/en/exment.zip
sudo unzip exment.zip
sudo rm exment.zip -f
cd exment
~~~

- Set the file permissions. Run the following commands.

~~~
# Add the minimum permissions
sudo chmod 0775 /var/www/exment
sudo chown -R ec2-user:apache /var/www/exment

# Run the following command to give the permissions of the folders. Do 1 or 2
# 1. For the easy installation
sudo php artisan exment:setup-dir --easy=1
# 2. For a manual installation
sudo php artisan exment:setup-dir
~~~

Note: `exment:setup-dir` asks for the user name and the group name. If `[ ]` shows `ec2-user` and `apache`, press Enter twice without typing anything.

- Run the following commands to connect to Redis and AWS S3.

~~~
cd /var/www/exment
composer require league/flysystem-aws-s3-v3 ~3.0
composer require predis/predis
~~~

- Edit the .env file.

~~~

# Change the existing setting values
CACHE_STORE=redis #where the cache is saved. Only the name that config/cache.php of the site reads is used, so write both
CACHE_DRIVER=redis
SESSION_DRIVER=redis #To change where the session is saved. Rewrite to redis
REDIS_CLIENT=predis #Connect to Redis with "predis" installed above
REDIS_HOST=127.0.0.1 #redis host name
REDIS_PASSWORD=XXXXXX #redis password, write it only if one is set
REDIS_PORT=6379 #redis port number, write it only if it is not 6379


# Add new setting values
EXMENT_DRIVER_EXMENT=s3
EXMENT_DRIVER_BACKUP=s3
EXMENT_DRIVER_TEMPLATE=s3
EXMENT_DRIVER_PLUGIN=s3
AWS_ACCESS_KEY_ID=(S3 access key)
AWS_SECRET_ACCESS_KEY=(S3 secret access key)
AWS_DEFAULT_REGION=(S3 region. Example: ap-northeast-1)
AWS_BUCKET_EXMENT=(AWS S3 bucket used for attachments)
AWS_BUCKET_BACKUP=(AWS S3 bucket used for backups)
AWS_BUCKET_TEMPLATE=(AWS S3 bucket used for templates)
AWS_BUCKET_PLUGIN=(AWS S3 bucket used for plugins)
~~~

Note: do not add the values for the load balancer here. Add them in "[Others](/install_aws#others)" after you have created the load balancer.

- In the browser of your own PC, open the IP address of the web server you made and finish the initial installation of Exment. The address to open is `http://(IP address of the server)/admin`. If it does not open with `/admin`, open it without.  
Note: when the check of the system requirements shows only warnings, clicking the button to go on shows "Some items are warning. Are you sure you want to install?". Read the warnings, and if they are fine, press OK and go on.

- Note: if you installed by the easy installation, run the following command when the initial installation is finished. It puts back the permissions that are needed only during installation.

~~~
cd /var/www/exment
sudo php artisan exment:setup-dir --easy_clear=1
~~~

- When the initial installation is finished, make the settings file (`.env`) unreadable to other people.

~~~
cd /var/www/exment
sudo chmod 640 .env
~~~

#### When changing web server settings
- When you have updated Exment, updated PHP files or changed setting values, run the following command. PHP runs on php-fpm, so restart php-fpm.

~~~
sudo systemctl restart php-fpm
~~~


#### Web server AMI settings

Create an AMI (a server image) of the web server, for example for making the web servers redundant.

- In the EC2 menu of the AWS Console, click "Actions" → "Image" → "Create image".

- Enter the image name and so on (example : exment-ami) and create the image.

- After a few minutes, the image you just made is in "AMIs" of the left menu.


#### Create web server B from AMI
- In "AMIs" of the left menu, select the image made above and click the "Launch" button.

Create a web server with the following settings.
  - Instance size : any (example : t3.micro)
  - Number of instances : 1
  - Network : the VPC created earlier
  - Subnet : public subnet B
  - Auto-assign public IP : Enable
  - Tag : key - Name, value - any (example : exment-web2)
  - Security group : Security Group - SSH Private, Security Group-Web


### Amazon Elastic Load Balancing
- Load balancer type : Application Load Balancer
- Name : any (example : exment-alb)
- Listener : HTTP or HTTPS
- VPC : the VPC you created
- Availability Zones : select all
- Security group : Security Group-Web
- Target group : any (example : exment-alb-tg)
- Target group instances : select the two web servers you created and add them to "Registered"

When the settings are done, the web servers can be accessed through the DNS of the load balancer.


### Others
After creating the load balancer, make the settings for using it on **both web servers A and B**.

- Add the values of [Settings when using a reverse proxy](/additional_reverse_proxy) to the `.env` file. Use the same values on both servers.  
If the listener of the load balancer uses HTTPS and the communication with the web servers uses HTTP, also add `ADMIN_HTTPS=true`.
- Make the configuration cache again. The changes in `.env` do not take effect until you do this.

~~~
cd /var/www/exment
sudo -u apache php artisan config:cache
~~~

- Restart php-fpm.

~~~
sudo systemctl restart php-fpm
~~~


## Correspondence when upgrading PHP version
This has moved to ["Correspondence when upgrading PHP version" of Environment construction with AWS - single configuration](/install_aws_single?id=correspondence-when-upgrading-php-version).
