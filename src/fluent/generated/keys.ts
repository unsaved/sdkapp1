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
                composite: [
                    {
                        table: 'sys_dictionary'
                        id: '3b07965bce5c457891df2c6d1edbfae0'
                        key: {
                            name: 'x_2216795_hw_to_do'
                            element: 'deadline'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3e15340611e34c01b4ef692fc6056283'
                        key: {
                            name: 'x_2216795_hw_to_do'
                            element: 'task'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '4da5e03108674fb49a597f4552dfc3d5'
                        key: {
                            name: 'x_2216795_hw_to_do'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '503aeee5be9247ea96ace3ce89393ec0'
                        key: {
                            name: 'x_2216795_hw_to_do'
                            element: 'task'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '56a6617452cb44448afe55bba46aacac'
                        key: {
                            name: 'x_2216795_hw_to_do'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '699906096fbc4ddcae91e6cfd4ae271a'
                        key: {
                            name: 'x_2216795_hw_to_do'
                            element: 'matrix'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6f7f6cfbdd3748d3a9d840782c2f8d20'
                        key: {
                            name: 'x_2216795_hw_to_do'
                            element: 'deadline'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7d4a850942fe4fd98868461f7ede0f3c'
                        key: {
                            name: 'x_2216795_hw_to_do'
                            element: 'bool'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '96eb97f7a1e14fd2a6e4f6df1d569aac'
                        key: {
                            name: 'x_2216795_hw_to_do'
                            element: 'matrix'
                            value: 'delegate'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b4f42686f73a4134a241081b35711d11'
                        key: {
                            name: 'x_2216795_hw_to_do'
                            element: 'matrix'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c1cd18fc91824217a18bbebc0a6bc5b0'
                        key: {
                            name: 'x_2216795_hw_to_do'
                            element: 'bool'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cd4c8b58817c4845a456d70fb09ea4e0'
                        key: {
                            name: 'x_2216795_hw_to_do'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ce163fc550d14ac5b8bcdf32c8384d8a'
                        key: {
                            name: 'x_2216795_hw_to_do'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e7f52c60e9e149b89de989bb67697dd7'
                        key: {
                            name: 'x_2216795_hw_to_do'
                            element: 'matrix'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'eb13f5aefe1045c28dcfde8d8b5867cb'
                        key: {
                            name: 'x_2216795_hw_to_do'
                            element: 'matrix'
                            value: 'do'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ee5f1664f7e94ce1a69590b602020fcb'
                        key: {
                            name: 'x_2216795_hw_to_do'
                            element: 'matrix'
                            value: 'decide'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ffe9398307db4c3c86005fc28b5d3ce2'
                        key: {
                            name: 'x_2216795_hw_to_do'
                            element: 'matrix'
                            value: 'delete'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                ]
            }
        }
    }
}
