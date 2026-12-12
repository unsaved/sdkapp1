import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '6d89b339e99c4ee7b939d245b53fcbc5'
                    }
                    br0: {
                        table: 'sys_script'
                        id: 'f3b9c601669b4372949d9840e06f30ea'
                    }
                    cs0: {
                        table: 'sys_script_client'
                        id: '70fb7156283a4ad7887121b147342ebf'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '0c43ec79ac7847feb0ac95aefe8ca78e'
                    }
                    src_server_script_js: {
                        table: 'sys_module'
                        id: 'ce18058b2afc4db5803bab5a3608cdd1'
                    }
                }
            }
        }
    }
}
