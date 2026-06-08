const e = f;
(function(F, s) {
    const X = f
      , d = F();
    while (!![]) {
        try {
            const a = -parseInt(X(0xc5)) / 0x1 + -parseInt(X(0xe5)) / 0x2 * (parseInt(X(0xff)) / 0x3) + parseInt(X(0x104)) / 0x4 + -parseInt(X(0xf5)) / 0x5 * (-parseInt(X(0xe4)) / 0x6) + -parseInt(X(0xdc)) / 0x7 + -parseInt(X(0xad)) / 0x8 + parseInt(X(0x105)) / 0x9 * (parseInt(X(0xa4)) / 0xa);
            if (a === s)
                break;
            else
                d['push'](d['shift']());
        } catch (R) {
            d['push'](d['shift']());
        }
    }
}(l, 0x69197));
const y = (function() {
    let F = !![];
    return function(s, d) {
        const a = F ? function() {
            if (d) {
                const R = d['apply'](s, arguments);
                return d = null,
                R;
            }
        }
        : function() {}
        ;
        return F = ![],
        a;
    }
    ;
}())
  , t = y(this, function() {
    const M = f;
    return t[M(0x109)]()[M(0xf6)]('(((.+)+)+)+$')['toString']()['constructor'](t)[M(0xf6)]('(((.+)+)+)+$');
});
t();
function f(r, v) {
    const t = l();
    return f = function(y, F) {
        y = y - 0x9c;
        let s = t[y];
        return s;
    }
    ,
    f(r, v);
}
const v = (function() {
    let F = !![];
    return function(s, d) {
        const a = F ? function() {
            const U = f;
            if (d) {
                const R = d[U(0xd1)](s, arguments);
                return d = null,
                R;
            }
        }
        : function() {}
        ;
        return F = ![],
        a;
    }
    ;
}())
  , r = v(this, function() {
    const j = f;
    let F;
    try {
        const a = Function('return\x20(function()\x20' + j(0x9e) + ');');
        F = a();
    } catch (R) {
        F = window;
    }
    const s = F[j(0xdd)] = F['console'] || {}
      , d = ['log', j(0xa7), 'info', j(0xc9), j(0x10e), j(0xb3), j(0xeb)];
    for (let H = 0x0; H < d[j(0xbf)]; H++) {
        const B = v['constructor'][j(0xac)][j(0x100)](v)
          , A = d[H]
          , W = s[A] || B;
        B[j(0xa5)] = v[j(0x100)](v),
        B[j(0x109)] = W[j(0x109)]['bind'](W),
        s[A] = B;
    }
});
r();
const enhancementPresets = {
    'basicCleanup': {
        'loudness': {
            'target_level': -0x17,
            'speech_threshold': 0x14,
            'peak_limit': -0x2,
            'peak_reference': e(0xda)
        },
        'dynamics': {
            'range_control': {
                'amount': e(0xc3)
            }
        },
        'noise': {
            'reduction': {
                'amount': e(0xa8)
            }
        },
        'speech': {
            'isolation': {
                'amount': 0x46
            },
            'sibilance': {
                'reduction': {
                    'enable': !![],
                    'amount': e(0xc3)
                }
            }
        }
    },
    'applePodcast': {
        'loudness': {
            'target_level': -0x10,
            'dialog_intelligence': !![],
            'speech_threshold': 0x12,
            'peak_limit': -0x1,
            'peak_reference': e(0xed)
        },
        'dynamics': {
            'range_control': {
                'amount': 'medium'
            }
        },
        'noise': {
            'reduction': {
                'amount': e(0xb8)
            }
        },
        'speech': {
            'isolation': {
                'amount': 0x5a
            },
            'sibilance': {
                'reduction': {
                    'enable': !![],
                    'amount': e(0xa8)
                }
            }
        }
    },
    'extremelyNoisyLowAudio': {
        'loudness': {
            'target_level': -0x12,
            'speech_threshold': 0x16,
            'peak_limit': -0x2,
            'peak_reference': e(0xda)
        },
        'dynamics': {
            'range_control': {
                'amount': 'high'
            }
        },
        'noise': {
            'reduction': {
                'amount': e(0xa0)
            }
        },
        'speech': {
            'isolation': {
                'amount': 0x64
            },
            'sibilance': {
                'reduction': {
                    'enable': !![],
                    'amount': e(0xb8)
                }
            }
        }
    },
    'interviewControlled': {
        'loudness': {
            'target_level': -0x14,
            'speech_threshold': 0x15,
            'peak_limit': -0x3,
            'peak_reference': e(0xda)
        },
        'dynamics': {
            'range_control': {
                'amount': e(0xa8)
            }
        },
        'noise': {
            'reduction': {
                'amount': 'medium'
            }
        },
        'speech': {
            'isolation': {
                'amount': 0x50
            },
            'sibilance': {
                'reduction': {
                    'enable': !![],
                    'amount': e(0xc3)
                }
            }
        }
    },
    'studioQuality': {
        'loudness': {
            'target_level': -0x12,
            'dialog_intelligence': !![],
            'speech_threshold': 0x12,
            'peak_limit': -0x3,
            'peak_reference': e(0xed)
        },
        'dynamics': {
            'range_control': {
                'amount': e(0xb8)
            }
        },
        'noise': {
            'reduction': {
                'amount': e(0xb8)
            }
        },
        'speech': {
            'isolation': {
                'amount': 0x64
            },
            'sibilance': {
                'reduction': {
                    'enable': !![],
                    'amount': e(0xa8)
                }
            }
        }
    },
    'mobileRecording': {
        'loudness': {
            'target_level': -0x18,
            'speech_threshold': 0x13,
            'peak_limit': -0x2,
            'peak_reference': 'sample'
        },
        'dynamics': {
            'range_control': {
                'amount': 'low'
            }
        },
        'noise': {
            'reduction': {
                'amount': e(0xa8)
            }
        },
        'speech': {
            'isolation': {
                'amount': 0x3c
            },
            'click': {
                'reduction': {
                    'enable': !![],
                    'amount': e(0xa8)
                }
            }
        }
    },
    'lectureCapture': {
        'loudness': {
            'target_level': -0x14,
            'speech_threshold': 0x14,
            'peak_limit': -0x2,
            'peak_reference': 'sample'
        },
        'dynamics': {
            'range_control': {
                'amount': 'low'
            }
        },
        'noise': {
            'reduction': {
                'amount': 'medium'
            }
        },
        'speech': {
            'isolation': {
                'amount': 0x46
            },
            'sibilance': {
                'reduction': {
                    'enable': !![],
                    'amount': e(0xa8)
                }
            }
        }
    },
    'podcastHighQuality': {
        'loudness': {
            'target_level': -0x10,
            'dialog_intelligence': !![],
            'speech_threshold': 0x12,
            'peak_limit': -0x1,
            'peak_reference': e(0xed)
        },
        'dynamics': {
            'range_control': {
                'amount': 'high'
            }
        },
        'noise': {
            'reduction': {
                'amount': e(0xb8)
            }
        },
        'speech': {
            'isolation': {
                'amount': 0x64
            },
            'sibilance': {
                'reduction': {
                    'enable': !![],
                    'amount': e(0xb8)
                }
            },
            'plosive': {
                'reduction': {
                    'enable': !![],
                    'amount': e(0xa8)
                }
            },
            'click': {
                'reduction': {
                    'enable': !![],
                    'amount': e(0xb8)
                }
            }
        }
    }
};
async function dbyFetchLambda(F, s, d) {
    const Q = e
      , a = {
        'Content-Type': Q(0xb0)
    };
    d && (a['authorization2'] = d);
    console[Q(0x9c)](Q(0xd7) + F + '\x27\x20to\x20.../aiprocess\x20with\x20data:', s, Q(0xca), a);
    const R = await fetch(Q(0xf7), {
        'method': Q(0xe7),
        'headers': a,
        'body': JSON[Q(0xcb)]({
            'operation': F,
            ...s
        })
    })
      , H = await R['text']();
    if (!R['ok']) {
        console[Q(0xc9)](Q(0xa3) + F + '):', H, Q(0xdb), s);
        try {
            const B = JSON[Q(0xd6)](H);
            if (B && B[Q(0x9f)])
                throw new Error(Q(0xe6) + F + ':\x20' + B[Q(0x9f)]);
        } catch (A) {}
        throw new Error('AI\x20Process\x20Lambda\x20Error\x20for\x20' + F + ':\x20' + H[Q(0xce)](0x0, 0xc8));
    }
    try {
        return JSON[Q(0xd6)](H);
    } catch (W) {
        console[Q(0xc9)](Q(0xd9) + F + Q(0x101), W, Q(0xd8), H);
        throw new Error('Failed\x20to\x20parse\x20AI\x20Process\x20Lambda\x20response\x20for\x20' + F + ':\x20' + W[Q(0x9f)]);
    }
}
function l() {
    const n = ['HTTP\x20error\x20fetching\x20file\x20from\x20presigned\x20URL:', 'plosive_reduction_enable', 'dby\x20upload\x20failed\x20with\x20status\x20', 'enable', '6jmaQzG', 'bind', '\x27\x20response:', 'jobId', 'HTTP\x20error\x20', '380120EudIsO', '9xPWyOD', 'getUploadUrl', 'loudness', 'onerror', 'toString', 'Cloud\x20Manager\x20Lambda\x20response\x20does\x20not\x20contain\x20a\x20valid\x20downloadUrl\x20string:', 'checkJobStatus', 'Error\x20in\x20dbyFetchDownloadLink:', 'Authorization\x20token\x20is\x20missing\x20for\x20download\x20link\x20request.', 'exception', 'Invalid\x20download\x20link\x20format\x20received\x20from\x20Cloud\x20Manager\x20Lambda.', 'log', 'sibilance_reduction_amount', '{}.constructor(\x22return\x20this\x22)(\x20)', 'message', 'max', 'responseText', 'string', 'Error\x20from\x20dby\x20AI\x20Process\x20Lambda\x20(Operation:\x20', '17836810kckJuM', '__proto__', 'lengthComputable', 'warn', 'medium', 'upload', 'Unexpected\x20response\x20structure\x20from\x20enhanceAudio\x20or\x20missing\x20jobId:', 'Content-Type', 'prototype', '2944104SKJNOG', 'round', 'speech', 'application/json', 'Failed\x20to\x20retrieve\x20the\x20dby\x20upload\x20URL.', 'title', 'table', 'PUT', 'Headers:', '\x20-\x20', 'noise', 'high', 'dbyFetchDownloadLink:\x20userToken\x20(Cognito\x20JWT\x20ID\x20Token)\x20is\x20missing.', 'dialog_intelligence', 'GET', 'https://1bapz7lrvf.execute-api.us-east-1.amazonaws.com/test/cloud?fileId=', 'amount', 'entries', 'length', 'dbyFetchDownloadLink:\x20Sending\x20GET\x20to\x20.../test/cloud.\x20URL:\x20', 'onprogress', 'Error\x20', 'low', 'Failed\x20to\x20start\x20dby\x20enhancement\x20process\x20or\x20invalid\x20Job\x20ID\x20received.', '695874xAvBjE', '\x20from\x20Cloud\x20Manager\x20Lambda:\x20', 'Original\x20file\x20name\x20for\x20Cloud\x20Manager\x20Lambda\x20is\x20required.', 'onload', 'error', 'and\x20headers:', 'stringify', 'details', 'status', 'substring', 'fromEntries', 'click_reduction_enable', 'apply', 'downloadUrl', 'enhanceAudio', 'open', 'target_level', 'parse', 'dbyFetchLambda:\x20Sending\x20operation\x20\x27', 'Response\x20Text:', 'Parsing\x20error\x20for\x20AI\x20Process\x20operation\x20\x27', 'sample', 'Request\x20Data:', '1082851cXdxYo', 'console', 'text', 'dbyStartEnhancement\x20received\x20a\x20string\x20response,\x20assuming\x20it\x27s\x20the\x20Job\x20ID:', 'audio/wav', 'sibilance_reduction_enable', 'URL:', 'uploadUrl', '12bJlpMt', '473026CFKPGm', 'AI\x20Process\x20Lambda\x20Error\x20for\x20', 'POST', '\x20fetching\x20file:\x20', 'plosive_reduction_amount', 'audio', 'trace', 'Fetching\x20actual\x20file\x20from\x20Download\x20URL:', 'true_peak', 'setRequestHeader', 'Error\x20from\x20dby\x20API:\x20', 'detail', '&operation=download&source=D', 'dynamics', 'peak_limit', 'peak_reference', '608455PZRSSQ', 'search', 'https://ihadcrs8d8.execute-api.us-east-1.amazonaws.com/prod/aiprocess', 'total', 'Detailed\x20error\x20from\x20dby\x20API:', 'function'];
    l = function() {
        return n;
    }
    ;
    return l();
}
async function dbyGetUploadUrl(F, s, d) {
    const G = e
      , a = await dbyFetchLambda(G(0x106), {
        'fileName': F,
        'fileExtension': s
    }, d)
      , R = a[G(0xe3)] || a;
    if (!R)
        throw new Error(G(0xb1));
    return R;
}
async function dbyUploadFile(F, s, d) {
    return new Promise( (a, R) => {
        const h = f
          , H = new XMLHttpRequest();
        H[h(0xd4)](h(0xb4), F),
        H[h(0xa9)][h(0xc1)] = function(B) {
            const w = h;
            if (B[w(0xa6)] && typeof d === w(0xfa)) {
                const A = Math[w(0xae)](B['loaded'] / B[w(0xf8)] * 0x64);
                d(A);
            }
        }
        ,
        H[h(0xc8)] = async function() {
            const C = h;
            H['status'] === 0xc8 ? a() : R(new Error(C(0xfd) + H['status'] + ':\x20' + H[C(0xa1)]));
        }
        ,
        H[h(0x108)] = function() {
            R(new Error('dby\x20upload\x20failed\x20due\x20to\x20network\x20error.'));
        }
        ,
        H[h(0xee)](h(0xab), h(0xe0)),
        H['send'](s);
    }
    );
}
async function dbyStartEnhancement(F, s, d, a) {
    const b = e
      , R = await dbyFetchLambda(b(0xd3), {
        'fileName': F,
        'fileExtension': s,
        'enhancements': d
    }, a);
    if (R && R[b(0x102)])
        return R['jobId'];
    else {
        if (R && typeof R === b(0xa2) && R['length'] > 0xa)
            return console[b(0xa7)](b(0xdf), R),
            R;
        else {
            console['error'](b(0xaa), R);
            throw new Error(b(0xc4));
        }
    }
}
async function dbyCheckJobStatus(F, s, d) {
    const z = e
      , a = await dbyFetchLambda(z(0x10b), {
        'jobId': F,
        'fileName': s
    }, d)
      , R = a[z(0xcd)]
      , H = a['progress'] || 0x0;
    if (a['details']) {
        console['error'](z(0xf9), a[z(0xcc)]);
        throw new Error(z(0xef) + a[z(0xcc)][z(0xb2)] + z(0xb6) + a[z(0xcc)][z(0xf0)]);
    }
    return {
        'status': R,
        'progress': H
    };
}
async function dbyFetchDownloadLink(F, s) {
    const L = e;
    try {
        if (!s) {
            console[L(0xc9)](L(0xb9));
            throw new Error(L(0x10d));
        }
        if (!F) {
            console[L(0xc9)]('dbyFetchDownloadLink:\x20originalFileNameForCloudManager\x20is\x20missing.');
            throw new Error(L(0xc7));
        }
        const d = L(0xbc) + encodeURIComponent(F) + L(0xf1)
          , a = new Headers({
            'Authorization': s,
            'Content-Type': L(0xb0)
        });
        console[L(0x9c)](L(0xc0) + d, L(0xb5), Object[L(0xcf)](a[L(0xbe)]()));
        const R = await fetch(d, {
            'method': L(0xbb),
            'headers': a
        })
          , H = await R[L(0xde)]();
        if (!R['ok']) {
            console['error']('Error\x20from\x20Cloud\x20Manager\x20Lambda\x20(.../test/cloud):', H, L(0xe2), d);
            throw new Error(L(0xc2) + R[L(0xcd)] + L(0xc6) + H[L(0xce)](0x0, 0xc8));
        }
        const B = JSON[L(0xd6)](H);
        if (!B || typeof B['downloadUrl'] !== L(0xa2)) {
            console[L(0xc9)](L(0x10a), B);
            throw new Error(L(0x10f));
        }
        const A = B[L(0xd2)];
        console[L(0x9c)](L(0xec), A);
        const W = await fetch(A);
        if (!W['ok']) {
            const V = await W['text']();
            console[L(0xc9)](L(0xfb), W['status'], V);
            throw new Error(L(0x103) + W['status'] + L(0xe8) + V[L(0xce)](0x0, 0x64));
        }
        return await W['blob']();
    } catch (E) {
        console['error'](L(0x10c), E);
        throw E;
    }
}
function dbyGetEnhancementParams(F, s, d) {
    const p = e;
    let a = {};
    s && enhancementPresets[s] && (a = JSON[p(0xd6)](JSON[p(0xcb)](enhancementPresets[s])));
    let R = {
        'content': {
            'type': F
        },
        'audio': a
    };
    return d && (d[p(0x107)] && d['loudness'][p(0xfe)] && (R[p(0xea)]['loudness'] = {
        'target_level': d[p(0x107)][p(0xd5)],
        'dialog_intelligence': d['loudness'][p(0xba)],
        'speech_threshold': d[p(0x107)][p(0xba)] ? d[p(0x107)]['speech_threshold'] : undefined,
        'peak_limit': d[p(0x107)][p(0xba)] ? d[p(0x107)][p(0xf3)] : undefined,
        'peak_reference': d['loudness'][p(0xf4)]
    }),
    d[p(0xf2)] && d[p(0xf2)][p(0xfe)] && (R['audio'][p(0xf2)] = {
        'range_control': {
            'amount': d['dynamics'][p(0xbd)]
        }
    }),
    d['noise'] && d[p(0xb7)]['enable'] && (R[p(0xea)][p(0xb7)] = {
        'reduction': {
            'amount': d[p(0xb7)]['amount']
        }
    }),
    d[p(0xaf)] && d[p(0xaf)]['enable'] && (R[p(0xea)][p(0xaf)] = {
        'isolation': {
            'enable': d[p(0xaf)]['isolation_enable'],
            'amount': parseInt(d[p(0xaf)]['isolation_amount'])
        },
        'sibilance': {
            'reduction': {
                'enable': d['speech'][p(0xe1)],
                'amount': d['speech'][p(0x9d)]
            }
        },
        'plosive': {
            'reduction': {
                'enable': d[p(0xaf)][p(0xfc)],
                'amount': d[p(0xaf)][p(0xe9)]
            }
        },
        'click': {
            'reduction': {
                'enable': d[p(0xaf)][p(0xd0)],
                'amount': d[p(0xaf)]['click_reduction_amount']
            }
        }
    })),
    R;
}
