TEMPLATE    = app
QT         += opengl 

INCLUDEPATH +=  /usr/include/glm

FORMS += MyForm.ui

HEADERS += MyForm.h MyGLWidget.h

SOURCES += main.cpp \
        MyForm.cpp MyGLWidget.cpp

DISTFILES += \
    /home/lidia/workspace/Indi/EsqueletEx1/EX1_Base/shaders/basicShader.frag \
    shaders/basicShader.vert
