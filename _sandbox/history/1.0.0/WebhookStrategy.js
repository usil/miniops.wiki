/*
 *   Copyright (c) 2023 JRichardsz
 *   All rights reserved.

 *   Permission is hereby granted, free of charge, to any person obtaining a copy
 *   of this software and associated documentation files (the "Software"), to deal
 *   in the Software without restriction, including without limitation the rights
 *   to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 *   copies of the Software, and to permit persons to whom the Software is
 *   furnished to do so, subject to the following conditions:
 
 *   The above copyright notice and this permission notice shall be included in all
 *   copies or substantial portions of the Software.
 
 *   THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 *   IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 *   FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 *   AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 *   LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 *   OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 *   SOFTWARE.
 */

const logger = require('../common/Logger.js');
const DevopsTask = require('../core/DevopsTask.js');
const ShellHelper = require('../common/ShellHelper.js');
const Pipeline = require('../core/Pipeline.js');
const schedule = require('node-schedule');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

function WebhookStrategy(){

    this.start = async(expressInstance) => {
        expressInstance.post("/v1/webhook", this.postEndpotint);
    }

    this.postEndpotint = async(req, res) => {
        var uuidExecution = uuidv4();
        logger.info('Starting job: '+uuidExecution);
        var response;
        try {
          response = await devopsTask.start(
            params.git_url,
            params.git_branch,
            params.yaml_location
          );
          logger.info("completed: "+uuidExecution)
        } catch (error) {
          logger.error(error);
          logger.info("failed: " + uuidExecution);        
        }
        logger.info(response.code==0?"completed : "+uuidExecution: "failed : "+uuidExecution)
    }

}

module.exports = PullingStrategy;