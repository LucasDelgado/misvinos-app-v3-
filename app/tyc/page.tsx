"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail } from "lucide-react";

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors mt-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="dark:bg-gray-800 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white">
              Términos y Condiciones de Uso
            </CardTitle>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Última actualización: 03/06/2025
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="prose dark:prose-invert max-w-none">
              <p className="text-gray-600 dark:text-gray-300">
                Bienvenido/a a MisVinos. Al acceder y utilizar nuestra
                aplicación, aceptás los siguientes Términos y Condiciones:
              </p>

              <div className="space-y-8 mt-6">
                {/* Sección 1 */}
                <section>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    1. Uso de la Aplicación
                  </h2>
                  <p className="text-gray-600 dark:text-gray-300">
                    La aplicación MisVinos permite a los usuarios iniciar sesión
                    utilizando servicios de autenticación de terceros como
                    Google, Facebook o Twitter. El único propósito del inicio de
                    sesión es identificar al usuario de manera segura.
                  </p>
                </section>

                {/* Sección 2 */}
                <section>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    2. Información que recopilamos
                  </h2>
                  <p className="text-gray-600 dark:text-gray-300">
                    Al iniciar sesión, recopilamos tu dirección de correo
                    electrónico y un identificador único proporcionado por el
                    servicio de autenticación que elijas (Google, Facebook o
                    Twitter). Esta información se guarda de forma segura
                    utilizando los servicios de autenticación de Supabase y no
                    se comparte con terceros.
                  </p>
                </section>

                {/* Sección 3 */}
                <section>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    3. Uso de la información
                  </h2>
                  <p className="text-gray-600 dark:text-gray-300">
                    La información recopilada se utiliza únicamente para:
                  </p>
                  <ul className="list-disc pl-6 mt-2 space-y-2 text-gray-600 dark:text-gray-300">
                    <li>Autenticación del usuario.</li>
                    <li>Asociar tu cuenta a tus registros dentro de la app.</li>
                  </ul>
                  <p className="mt-3 text-gray-600 dark:text-gray-300">
                    No enviamos correos no solicitados, ni utilizamos tus datos
                    para fines comerciales ni publicitarios.
                  </p>
                </section>

                {/* Sección 4 */}
                <section>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    4. Seguridad
                  </h2>
                  <p className="text-gray-600 dark:text-gray-300">
                    Tomamos medidas razonables para proteger la información
                    almacenada en nuestros servidores. Sin embargo, ningún
                    sistema es completamente seguro y el uso del servicio es
                    bajo tu propio riesgo.
                  </p>
                </section>

                {/* Sección 5 */}
                <section>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    5. Cambios en los Términos
                  </h2>
                  <p className="text-gray-600 dark:text-gray-300">
                    Nos reservamos el derecho de modificar estos Términos en
                    cualquier momento. Los cambios serán notificados en esta
                    misma página. El uso continuado de la app implica la
                    aceptación de las modificaciones.
                  </p>
                </section>

                {/* Sección 6 */}
                <section>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    6. Contacto
                  </h2>
                  <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-300">
                    <Mail className="h-5 w-5" />
                    <p>
                      Si tenés preguntas sobre estos Términos y Condiciones,
                      podés contactarnos a:{" "}
                      <a
                        href="mailto:mis.vinos.app@gmail.com"
                        className="text-purple-600 dark:text-purple-400 hover:underline"
                      >
                        mis.vinos.app@gmail.com
                      </a>
                    </p>
                  </div>
                </section>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
