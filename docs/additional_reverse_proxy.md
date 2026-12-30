# Settings when using a reverse proxy
These are the settings for when a reverse proxy (a server that receives the Web requests first and passes them to the Web server) is placed in front of the Exment server.  
There are two parts: the settings on the Exment side and the settings on the reverse proxy server side.

> These steps were partially revised in v3.7.2.

## Introduction
In some cases, the server (or service) that receives Web requests, such as a cloud service load balancer (hereafter, the reverse proxy server), is different from the Web server.  
In particular, the following configuration is sometimes used.  

- Communication from the Internet to the reverse proxy server : HTTPS
- Communication from the reverse proxy server to the Web server : HTTP

![Reverse proxy](img/quickstart/reverse_proxy1.png)


The additional settings of the reverse proxy server and of Exment that are needed for such a configuration are written below.  



<figure class="dg" data-dg="proxy_shape" role="group" aria-label="Traffic and places to set with a reverse proxy">
<div class="dg-row">
<div class="dg-node c-teal"><i class="dg-i i-globe"></i><div class="dg-t"><b>Browser</b><small>PC or phone of the user</small></div></div>
<div class="dg-arrow"><span>HTTPS</span></div>
<div class="dg-node c-blue main"><i class="dg-i i-shield"></i><div class="dg-t"><b>Reverse proxy server</b><small>Load balancer, nginx and so on</small></div></div>
<div class="dg-arrow"><span>HTTP</span></div>
<div class="dg-node c-violet main"><i class="dg-i i-server"></i><div class="dg-t"><b>Web server</b><small>Exment</small></div></div>
</div>
<div class="dg-row">
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-shield"></i>Settings on the reverse proxy</div>
<div class="dg-node c-blue"><i class="dg-i i-share"></i><div class="dg-t"><b>Add 4 headers when it forwards a request</b><small>X-Forwarded-Host: the host name opened</small><small>X-Forwarded-For: IP address of the user</small><small>X-Forwarded-Proto: http or https</small><small>X-Forwarded-Port: the port</small></div></div>
</div>
<div class="dg-group c-violet"><div class="dg-title"><i class="dg-i i-gear"></i>Settings on Exment (.env)</div>
<div class="dg-node c-violet sm"><i class="dg-i i-link"></i><div class="dg-t"><b>APP_URL</b><small>The URL that users open, starting with https://. Without “admin”</small></div></div>
<div class="dg-node c-violet sm"><i class="dg-i i-lock"></i><div class="dg-t"><b>ADMIN_HTTPS and ADMIN_USE_APP_URL</b><small>Set both to true</small></div></div>
<div class="dg-node c-violet sm"><i class="dg-i i-check"></i><div class="dg-t"><b>ADMIN_TRUST_PROXY_IPS</b><small>IP address of the reverse proxy server</small></div></div>
</div>
</div>
<figcaption>The web server receives HTTP, so both settings tell Exment that the user opened the page with https</figcaption>
</figure>

### Setup steps - Exment

- Edit the .env file.

~~~
# (Add to the existing value) URL up to the reverse proxy server. "admin" is not needed
APP_URL=https://XXXX.com 

# Add this if Internet <-> reverse proxy server uses HTTPS and reverse proxy server <-> Web server uses HTTP
ADMIN_HTTPS=true

# Use the "APP_URL" value above to generate URLs
ADMIN_USE_APP_URL=true

# IP addresses of the reverse proxy servers to trust as proxies. If multiple IP addresses are expected, separate them with commas
# * If the IP address is not fixed, or if nothing other than the reverse proxy server can access the Web server due to zone settings, you can also specify "*"
ADMIN_TRUST_PROXY_IPS=172.0.1.1,172.0.1.2
#ADMIN_TRUST_PROXY_IPS=*

# For AWS ELB, add the following value
ADMIN_TRUST_PROXY_HEADERS=HEADER_X_FORWARDED_AWS_ELB
~~~

- Run `php artisan config:cache` in the Exment folder. Until then, the change does not apply. See [Apply the change](/config#apply-the-change) for details.

- If you use [SAML authentication](/login_saml), set "Use Proxy" to YES in "Option Setting".
![Reverse proxy](img/quickstart/reverse_proxy2.png)


### Setup steps - Reverse proxy server

- When the reverse proxy server (load balancer, Nginx, etc.) forwards requests to the Web server, the following headers must be added.  
Please check that the headers are added.  
Note: These headers carry the access information up to the reverse proxy server. The Web server reads and uses them.  
    - X-Forwarded-Host : Host name that users open in their browsers
    - X-Forwarded-For : IP address of the client
    - X-Forwarded-Proto : http or https
    - X-Forwarded-Port : Port used to access the reverse proxy server

- Example: nginx

```
    location / {
        proxy_set_header X-Forwarded-Host $host;
        proxy_set_header X-Forwarded-For $remote_addr;
        proxy_set_header X-Forwarded-Proto https;
        proxy_set_header X-Forwarded-Port 443;
    }
```
Note: set the port that users open in their browsers. This example is for nginx as the outermost server.

- * To output the request values and header values for verification, add the following to ".env" in the root folder. They are output to storage/logs/laravel.log.

```
EXMENT_DEBUG_MODE_REQUEST=1
```

- When you have written it, run `php artisan config:cache`. When you have finished checking, remove this line and run `php artisan config:cache` again.


[←Back to list of additional settings](/quickstart_more)