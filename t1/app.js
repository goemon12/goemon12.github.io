CloudKit.configure({
    containers: [{
        containerIdentifier:
          "iCloud.jp.goemon.SharedBoard",

        apiTokenAuth: {
            apiToken:
              "1c0fb2158bee2bcfb5beb2e7dc66eee1e88684a89993d8de32aba20edd58cea8",
            persist:
              true
        },

        environment:
          "development"
    }]
});

const container =
    CloudKit.getDefaultContainer();

const database =
    container.publicCloudDatabase;

  
