# Default notification

To enable the mail notifications, you should set these variables:

| name | sample vale  | description |
|:--|:--|:--|
| smtp_host | smtp host  | description |
| smtp_port | smtp port  | description |
| smtp_user | admin_mail@acme.com  | description |
| smtp_password | ****  | description |
| smtp_secure | true  | true/false depending of your smtp configuration  |
| smt_reject_unauthorized | true  | true/false depending if your smtp has a self signed cert |
| smtp_from | noreply@mail.com  | same of auth user or an alias if your smtp allows it |


You could set them as env variables


**Linux**

```sh
export smtp_host=10.10.20.30
export smtp_port=2525
export smtp_user=jane
export smtp_password=****
export smtp_secure=true
export smtp_reject_unauthorized=false
export smtp_from=noreply@acme.com
```


**Windows**
```sh
set smtp_host=10.10.20.30
set smtp_port=2525
set smtp_user=jane
set smtp_password=****
set smtp_secure=true
set smtp_reject_unauthorized=false
set smtp_from=noreply@acme.com
```

or as cli argument

```sh
nohup miniops --action=start --smtp_host=... --smtp_port=...
```