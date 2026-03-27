#version 330 core

out vec4 FragColor;
uniform int areaTerra;
in vec4 vertex_color;


void main() {


    if ( areaTerra == 0){

        FragColor = vertex_color;

    } else {

        if ( (int(gl_FragCoord.y/10) % 2 == 0) && (int(gl_FragCoord.x/10) % 2 == 0) ) {

            discard;

        } else {

            if ( (int(gl_FragCoord.x/10) % 2 == 0) && (int(gl_FragCoord.y/10) % 2 != 0) ) {

                FragColor = vertex_color;

            } else if ((int(gl_FragCoord.x/10) % 2 != 0) && (int(gl_FragCoord.y/10) % 2 == 0)) {

                FragColor = vertex_color * 0.5;

                float borde = mod(gl_FragCoord.x, 10.0);

                if (borde >= 8.0) {

                    FragColor = vertex_color;
                }

            } else {


                int modul_x = int(mod(gl_FragCoord.x/10, 4.0));
                int modul_y = int(mod(gl_FragCoord.y/10, 4.0));

                if (modul_x == 1) {

                    if ( modul_y == 1 ){

                        FragColor = vertex_color* 0.5;
                        float borde = mod(gl_FragCoord.x, 10.0);

                        if (borde >= 8.0) {

                            FragColor = vertex_color;
                        }
                    } else if ( modul_y == 3 ){

                        FragColor = vertex_color;
                    }

                } else if (modul_x == 3){

                    if ( modul_y == 1 ){

                        FragColor = vertex_color;

                    } else if ( modul_y == 3 ){

                        FragColor = vertex_color* 0.5;
                        float borde = mod(gl_FragCoord.x, 10.0);

                        if (borde >= 8.0) {

                            FragColor = vertex_color;
                        }
                    }
                }
            }
        }
    }
}
