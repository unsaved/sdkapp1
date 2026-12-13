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
                        table: 'sys_ui_list_element'
                        id: '002388f303614b23a39bd03cf66044cb'
                        key: {
                            list_id: {
                                id: '07e888b057084b6c828960a4905b8e11'
                                key: {
                                    name: 'x_2216795_hw_dum1'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '07e888b057084b6c828960a4905b8e11'
                        key: {
                            name: 'x_2216795_hw_dum1'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1ea8ade6eabb496395b92762dce7ae07'
                        key: {
                            name: 'x_2216795_hw_dum1'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3b07965bce5c457891df2c6d1edbfae0'
                        key: {
                            name: 'x_2216795_hw_to_do'
                            element: 'deadline'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '3c3430f07c0544ec98dcb8ef09ebef2f'
                        key: {
                            name: 'x_2216795_hw_dum1'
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
                        table: 'sys_ui_list_element'
                        id: '459bcc4b7440407b92a4d00114c51de1'
                        key: {
                            list_id: {
                                id: '07e888b057084b6c828960a4905b8e11'
                                key: {
                                    name: 'x_2216795_hw_dum1'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'bool'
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
                        table: 'sys_ui_section'
                        id: '5164c215b27e4267a16dbfdb3f361c35'
                        key: {
                            name: 'x_2216795_hw_dum1'
                            caption: 'Dum1'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '53faac5ec407458cbc922a1f6d667701'
                        key: {
                            list_id: {
                                id: '07e888b057084b6c828960a4905b8e11'
                                key: {
                                    name: 'x_2216795_hw_dum1'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_created_on'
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
                        table: 'sys_ui_form_section'
                        id: '9641fb5ca2ab4f2fa2c0cdd4466f90fb'
                        key: {
                            sys_ui_form: {
                                id: 'ba81573f4fd045218aa5292335b7ffff'
                                key: {
                                    name: 'x_2216795_hw_dum1'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '5164c215b27e4267a16dbfdb3f361c35'
                                key: {
                                    name: 'x_2216795_hw_dum1'
                                    caption: 'Dum1'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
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
                        table: 'sys_db_object'
                        id: '9fa1bb8af5144a76aa0fd4172991876f'
                        key: {
                            name: 'x_2216795_hw_dum1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9fde23631c0240329a38e69185973715'
                        key: {
                            name: 'x_2216795_hw_dum1'
                            element: 'bool'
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
                        table: 'sys_ui_form'
                        id: 'ba81573f4fd045218aa5292335b7ffff'
                        key: {
                            name: 'x_2216795_hw_dum1'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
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
                        id: 'c436c8a36ad443ed90d9b65d0bb921fd'
                        key: {
                            name: 'x_2216795_hw_dum1'
                            element: 'NULL'
                            language: 'en'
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
                        id: 'd9d83d6363db4010950946bf431b4b2d'
                        key: {
                            name: 'x_2216795_hw_dum1'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e212255bbb2b4fbe9d26736f9b3ec041'
                        key: {
                            sys_ui_section: {
                                id: '5164c215b27e4267a16dbfdb3f361c35'
                                key: {
                                    name: 'x_2216795_hw_dum1'
                                    caption: 'Dum1'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'name'
                            position: '0'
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
                        table: 'sys_documentation'
                        id: 'f58fd48039914427b2e98b34e6b0b50a'
                        key: {
                            name: 'x_2216795_hw_dum1'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fb3f9333b6d94a209c7603b15dab1e51'
                        key: {
                            sys_ui_section: {
                                id: '5164c215b27e4267a16dbfdb3f361c35'
                                key: {
                                    name: 'x_2216795_hw_dum1'
                                    caption: 'Dum1'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'bool'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ff23f0a741da4102afab50b40fd8dc28'
                        key: {
                            name: 'x_2216795_hw_dum1'
                            element: 'bool'
                            language: 'en'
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
